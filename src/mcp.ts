import { httpJson } from "./http";
import { TokenManager } from "./oauth";

const PROTOCOL_VERSION = "2026-07-28";
const MAX_PAGES = 10000;

export class McpError extends Error {
  code: string;
  retryable: boolean;

  constructor(code: string, retryable: boolean, message: string) {
    super(message);
    this.code = code;
    this.retryable = retryable;
    this.name = "McpError";
  }
}

export interface McpClient {
  call(tool: string, args: Record<string, any>): Promise<any>;
}

export function createMcpClient(mcpUrl: string, tokens: TokenManager): McpClient {
  return {
    async call(tool, args) {
      return rpc(mcpUrl, tool, args, tokens, true);
    }
  };
}

async function rpc(
  mcpUrl: string,
  tool: string,
  args: Record<string, any>,
  tokens: TokenManager,
  retryAuth: boolean
): Promise<any> {
  const id = crypto.randomUUID();
  const token = await tokens.get();
  const payload = {
    jsonrpc: "2.0",
    id,
    method: "tools/call",
    params: {
      name: tool,
      arguments: args,
      _meta: {
        "io.modelcontextprotocol/protocolVersion": PROTOCOL_VERSION,
        "io.modelcontextprotocol/clientCapabilities": {}
      }
    }
  };

  const r = await httpJson({
    url: mcpUrl,
    method: "POST",
    contentType: "application/json",
    body: JSON.stringify(payload),
    headers: {
      Authorization: `Bearer ${token}`,
      "MCP-Protocol-Version": PROTOCOL_VERSION,
      "Mcp-Method": "tools/call",
      "Mcp-Name": tool
    }
  });

  if (r.status === 401 && retryAuth) {
    await tokens.get(true);
    return rpc(mcpUrl, tool, args, tokens, false);
  }
  if (r.status === 401) {
    throw new Error("授权已失效，请重新登录讯飞录音笔");
  }
  if (r.status === 403) {
    throw new Error("当前账号没有读取录音的权限");
  }
  if (r.status >= 400) {
    throw new Error(`录音服务请求失败（HTTP ${r.status}）`);
  }

  const resp = r.json;
  if (!resp || resp.jsonrpc !== "2.0" || resp.id !== id) {
    throw new McpError("INVALID_RESPONSE", true, "服务响应与请求不匹配");
  }
  if (resp.error) {
    throw new McpError(
      String(resp.error.code ?? "MCP_ERROR"),
      false,
      resp.error.message || "MCP 协议调用失败"
    );
  }

  const result = resp.result;
  if (result?.isError) {
    const meta = result._meta ?? {};
    const detail = meta["com.iflytek.recorder.mcp/error"] ?? {};
    const code = String(detail.errorCode ?? result.errorCode ?? "TOOL_ERROR");
    const retryable = !!detail.retryable;
    const message = String(detail.message ?? result.errorCode ?? "录音查询失败");
    throw new McpError(code, retryable, message);
  }

  const data = result?.structuredContent;
  if (!data || typeof data !== "object") {
    throw new McpError("INVALID_RESPONSE", true, "服务未返回有效数据");
  }

  return data;
}

export interface Recording {
  recordingId: string;
  title: string;
  createdAt: string;
  updatedAt: string;
  durationSeconds: number;
  transcriptStatus?: string;
  transcriptAvailable?: boolean;
}

export interface ListFilter {
  keyword?: string;
  createdFrom?: string;
  createdTo?: string;
}

export async function listRecordings(client: McpClient, filter: ListFilter = {}): Promise<Recording[]> {
  const out: Recording[] = [];
  const seen = new Set<string>();
  let cursor: string | undefined;

  for (let page = 0; page < MAX_PAGES; page++) {
    const args: Record<string, any> = { pageSize: 100 };
    if (filter.keyword) args.keyword = filter.keyword;
    if (filter.createdFrom) args.createdFrom = filter.createdFrom;
    if (filter.createdTo) args.createdTo = filter.createdTo;
    if (cursor) args.cursor = cursor;

    const p = await client.call("search_recordings", args);
    for (const rec of p.recordings ?? []) {
      if (rec?.recordingId && !seen.has(rec.recordingId)) {
        seen.add(rec.recordingId);
        out.push(rec);
      }
    }

    if (!p.hasMore) break;
    if (!p.nextCursor) {
      throw new McpError("INVALID_RESPONSE", true, "录音列表缺少下一页游标");
    }
    cursor = p.nextCursor;
  }

  return out;
}

export async function getTranscript(client: McpClient, recordingId: string, maxChars: number) {
  let cursor: string | undefined;
  const segments: any[] = [];
  let contentVersion = "";
  let format = "structured_segments";
  let segmentOffset;

  for (let page = 0; page < MAX_PAGES; page++) {
    const args: Record<string, any> = { recordingId, maxChars };
    if (cursor) args.cursor = cursor;
    const p = await client.call("get_transcript", args);

    if (page === 0) {
      contentVersion = p.contentVersion;
      format = p.format;
      segmentOffset = p.segmentOffset;
    } else if (p.contentVersion !== contentVersion) {
      throw new McpError("CONTENT_CHANGED", false, "转写内容已更新，请重新同步");
    }

    segments.push(...(p.segments ?? []));
    if (!p.hasMore) break;
    if (!p.nextCursor) {
      throw new McpError("INVALID_RESPONSE", true, "转写分页缺少下一页游标");
    }
    cursor = p.nextCursor;
  }

  segments.sort((a, b) => a.segmentIndex - b.segmentIndex);
  return {
    recordingId,
    format,
    contentVersion,
    segmentOffset,
    segments,
    nextCursor: null,
    hasMore: false
  };
}

export async function getSummary(client: McpClient, recordingId: string, maxChars: number) {
  let cursor: string | undefined;
  const parts: string[] = [];
  let contentVersion = "";
  let format = "markdown";

  for (let page = 0; page < MAX_PAGES; page++) {
    const args: Record<string, any> = { recordingId, maxChars };
    if (cursor) args.cursor = cursor;
    const p = await client.call("get_summary", args);

    if (page === 0) {
      contentVersion = p.contentVersion;
      format = p.format;
    } else if (p.contentVersion !== contentVersion) {
      throw new McpError("CONTENT_CHANGED", false, "总结内容已更新，请重新同步");
    }

    if (p.text) parts.push(p.text);
    if (!p.hasMore) break;
    if (!p.nextCursor) {
      throw new McpError("INVALID_RESPONSE", true, "总结分页缺少下一页游标");
    }
    cursor = p.nextCursor;
  }

  return {
    recordingId,
    format,
    contentVersion,
    text: parts.join(""),
    nextCursor: null,
    hasMore: false
  };
}

