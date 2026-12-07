import { requestUrl } from "obsidian";

export type DebugLogFn = (line: string) => void;

let debugLog: DebugLogFn | null = null;

export function setDebugLog(fn: DebugLogFn | null) {
  debugLog = fn;
}

export function debugNote(line: string) {
  debugLog?.(line);
}

export interface HttpJsonOptions {
  url: string;
  method?: string;
  headers?: Record<string, string>;
  body?: string;
  contentType?: string;
}

export interface HttpJsonResponse {
  status: number;
  json: any;
  text: string;
}

export async function httpJson(opts: HttpJsonOptions): Promise<HttpJsonResponse> {
  const headers: Record<string, string> = { ...(opts.headers ?? {}) };
  const param: any = {
    url: opts.url,
    method: opts.method ?? "GET",
    headers,
    throw: false
  };

  if (opts.body != null) {
    param.body = opts.body;
    param.contentType = opts.contentType ?? "application/json";
    headers["Content-Type"] = param.contentType;
  }

  let resp: any;
  try {
    debugLog?.(`→ ${opts.method ?? "GET"} ${opts.url}`);
    resp = await requestUrl(param);
    debugLog?.(`← HTTP ${resp.status} ${opts.url.split("/").pop()}`);
  } catch (err: any) {
    debugLog?.(`✗ ${opts.method ?? "GET"} ${opts.url} 异常: ${err?.message ?? String(err)}`);
    throw new Error(`网络请求失败：${err?.message ?? String(err)}`);
  }

  const text = typeof resp.text === "string" ? resp.text : "";
  let json: any = null;
  if (text) {
    try {
      json = JSON.parse(text);
    } catch {
      json = null;
    }
  }

  return { status: resp.status, json, text };
}

export function formBody(values: Record<string, string | number | undefined>): string {
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(values)) {
    if (value !== undefined) params.set(key, String(value));
  }
  return params.toString();
}

