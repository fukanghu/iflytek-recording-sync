"use strict";
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/main.ts
var main_exports = {};
__export(main_exports, {
  IflytekSyncPlugin: () => IflytekSyncPlugin,
  default: () => main_default
});
module.exports = __toCommonJS(main_exports);
var import_obsidian5 = require("obsidian");

// src/logo.ts
var LOGO_DATA_URI = "data:image/png;base64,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";

// src/authModal.ts
var import_obsidian = require("obsidian");
var AuthModal = class extends import_obsidian.Modal {
  constructor(app, flow, statusText, onCancel = null) {
    super(app);
    this.flow = flow;
    this.statusText = statusText;
    this.onCancel = onCancel;
  }
  onOpen() {
    const { contentEl } = this;
    contentEl.empty();
    contentEl.createEl("h2", { text: "\u767B\u5F55\u8BAF\u98DE\u5F55\u97F3" });
    contentEl.createEl("p", { text: this.statusText });
    const steps = contentEl.createEl("ol");
    steps.createEl("li", { text: "\u70B9\u4E0B\u9762\u7684\u3010\u590D\u5236\u94FE\u63A5\u3011" });
    steps.createEl("li", { text: "\u7C98\u8D34\u5230\u4F60\u5E73\u65F6\u7528\u7684\u6D4F\u89C8\u5668\uFF08Safari/Chrome\uFF09\u6253\u5F00" });
    steps.createEl("li", { text: "\u767B\u5F55\u8BAF\u98DE\u8D26\u53F7\u5E76\u786E\u8BA4\u6388\u6743" });
    steps.createEl("li", { text: "\u56DE\u5230 Obsidian \u7B49\u5F85\u81EA\u52A8\u5B8C\u6210\uFF08\u4FDD\u6301\u6253\u5F00\uFF09" });
    contentEl.createEl("a", {
      text: this.flow.verificationUriComplete,
      href: this.flow.verificationUriComplete,
      cls: "iflytek-auth-link"
    });
    const urlEl = contentEl.createEl("div", {
      text: this.flow.verificationUriComplete,
      cls: "iflytek-auth-url"
    });
    urlEl.style.userSelect = "all";
    urlEl.style.wordBreak = "break-all";
    urlEl.style.fontSize = "0.85em";
    urlEl.style.opacity = "0.85";
    contentEl.createEl("p", { text: "\u7528\u6237\u7801\uFF08\u70B9\u51FB\u590D\u5236\uFF09" });
    const codeEl = contentEl.createEl("div", {
      text: this.flow.userCode,
      cls: "iflytek-auth-code"
    });
    codeEl.addEventListener("click", () => {
      void navigator.clipboard.writeText(this.flow.userCode);
    });
    new import_obsidian.Setting(contentEl).addButton(
      (btn) => btn.setButtonText("\u590D\u5236\u94FE\u63A5").setCta().onClick(() => {
        void navigator.clipboard.writeText(this.flow.verificationUriComplete);
      })
    ).addButton(
      (btn) => btn.setButtonText("\u5728\u6D4F\u89C8\u5668\u4E2D\u6253\u5F00").onClick(() => window.open(this.flow.verificationUriComplete, "_blank"))
    );
    new import_obsidian.Setting(contentEl).addButton(
      (btn) => btn.setButtonText("\u53D6\u6D88").onClick(() => this.close())
    );
  }
  onClose() {
    this.contentEl.empty();
    this.onCancel?.();
  }
};

// src/http.ts
var import_obsidian2 = require("obsidian");
var debugLog = null;
function setDebugLog(fn) {
  debugLog = fn;
}
function debugNote(line) {
  debugLog?.(line);
}
async function httpJson(opts) {
  const headers = { ...opts.headers ?? {} };
  const param = {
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
  let resp;
  try {
    debugLog?.(`\u2192 ${opts.method ?? "GET"} ${opts.url}`);
    resp = await (0, import_obsidian2.requestUrl)(param);
    debugLog?.(`\u2190 HTTP ${resp.status} ${opts.url.split("/").pop()}`);
  } catch (err) {
    debugLog?.(`\u2717 ${opts.method ?? "GET"} ${opts.url} \u5F02\u5E38: ${err?.message ?? String(err)}`);
    throw new Error(`\u7F51\u7EDC\u8BF7\u6C42\u5931\u8D25\uFF1A${err?.message ?? String(err)}`);
  }
  const text = typeof resp.text === "string" ? resp.text : "";
  let json = null;
  if (text) {
    try {
      json = JSON.parse(text);
    } catch {
      json = null;
    }
  }
  return { status: resp.status, json, text };
}
function formBody(values) {
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(values)) {
    if (value !== void 0)
      params.set(key, String(value));
  }
  return params.toString();
}

// src/oauth.ts
var ISSUER = "https://api.iflyrecorder.com";
var MCP_URL = "https://api.iflyrecorder.com/mcp";
var SCOPES = ["recordings:read", "transcripts:read", "summaries:read"];
var CLIENT_NAME = "\u8BAF\u98DE\u5F55\u97F3\u7B14";
var DEVICE_GRANT = "urn:ietf:params:oauth:grant-type:device_code";
async function discoverOAuth() {
  const r = await httpJson({ url: `${ISSUER}/.well-known/oauth-authorization-server` });
  if (r.status < 200 || r.status >= 300 || !r.json) {
    throw new Error(`\u65E0\u6CD5\u83B7\u53D6 OAuth \u6388\u6743\u5143\u6570\u636E\uFF08HTTP ${r.status}\uFF09`);
  }
  const m = r.json;
  if (!m.registration_endpoint || !m.token_endpoint || !m.device_authorization_endpoint) {
    throw new Error("\u6388\u6743\u670D\u52A1\u4E0D\u652F\u6301\u8BBE\u5907\u6388\u6743");
  }
  return {
    registrationEndpoint: m.registration_endpoint,
    tokenEndpoint: m.token_endpoint,
    deviceAuthorizationEndpoint: m.device_authorization_endpoint
  };
}
async function registerClientIfNeeded(meta, existingClientId) {
  if (existingClientId)
    return existingClientId;
  const reg = await httpJson({
    url: meta.registrationEndpoint,
    method: "POST",
    contentType: "application/json",
    body: JSON.stringify({
      client_name: CLIENT_NAME,
      token_endpoint_auth_method: "none",
      grant_types: [DEVICE_GRANT, "refresh_token"],
      response_types: [],
      scope: SCOPES.join(" ")
    })
  });
  if (reg.status >= 400 || !reg.json?.client_id) {
    throw new Error(`OAuth \u5BA2\u6237\u7AEF\u6CE8\u518C\u5931\u8D25\uFF08HTTP ${reg.status}\uFF09`);
  }
  return reg.json.client_id;
}
async function startDeviceFlow(existingClientId) {
  const meta = await discoverOAuth();
  let clientId = await registerClientIfNeeded(meta, existingClientId);
  let dev = await requestDeviceAuthorization(meta, clientId);
  if (dev.status >= 400 && existingClientId) {
    clientId = await registerClientIfNeeded(meta);
    dev = await requestDeviceAuthorization(meta, clientId);
  }
  if (dev.status >= 400 || !dev.json) {
    throw new Error(`\u8BBE\u5907\u6388\u6743\u7533\u8BF7\u5931\u8D25\uFF08HTTP ${dev.status}\uFF09`);
  }
  const d = dev.json;
  return {
    verificationUri: d.verification_uri,
    verificationUriComplete: d.verification_uri_complete,
    userCode: d.user_code,
    expiresIn: d.expires_in,
    interval: d.interval || 5,
    clientId,
    deviceCode: d.device_code,
    tokenEndpoint: meta.tokenEndpoint
  };
}
async function requestDeviceAuthorization(meta, clientId) {
  return httpJson({
    url: meta.deviceAuthorizationEndpoint,
    method: "POST",
    contentType: "application/x-www-form-urlencoded",
    body: formBody({
      client_id: clientId,
      scope: SCOPES.join(" "),
      resource: MCP_URL
    })
  });
}
async function pollDeviceToken(flow) {
  let r;
  try {
    r = await httpJson({
      url: flow.tokenEndpoint,
      method: "POST",
      contentType: "application/x-www-form-urlencoded",
      body: formBody({
        grant_type: DEVICE_GRANT,
        client_id: flow.clientId,
        device_code: flow.deviceCode,
        resource: MCP_URL
      })
    });
  } catch (err2) {
    return { kind: "error", message: err2?.message ?? String(err2) };
  }
  if (r.status >= 200 && r.status < 300 && r.json?.access_token) {
    return { kind: "success", credentials: buildCredentials(flow.clientId, r.json) };
  }
  const err = r.json?.error;
  if (r.status < 200 || r.status >= 300) {
    debugNote(`token \u8F6E\u8BE2\uFF1AHTTP ${r.status} error=${err ?? "unknown"}`);
  }
  if (err === "authorization_pending")
    return { kind: "pending", slowDown: false };
  if (err === "slow_down")
    return { kind: "pending", slowDown: true };
  if (err === "access_denied")
    return { kind: "denied", message: "\u7528\u6237\u62D2\u7EDD\u4E86\u6388\u6743" };
  if (err === "expired_token")
    return { kind: "expired", message: "\u6388\u6743\u94FE\u63A5\u5DF2\u8FC7\u671F\uFF0C\u8BF7\u91CD\u65B0\u767B\u5F55" };
  if (err === "invalid_grant")
    return { kind: "error", message: "\u6388\u6743\u5DF2\u5931\u6548\uFF0C\u8BF7\u91CD\u65B0\u767B\u5F55" };
  return { kind: "error", message: `\u6388\u6743\u8F6E\u8BE2\u5931\u8D25\uFF08${err || r.status}\uFF09` };
}
function buildCredentials(clientId, t) {
  return {
    environment: "prod",
    issuer: ISSUER,
    mcpUrl: MCP_URL,
    clientId,
    accessToken: t.access_token,
    refreshToken: t.refresh_token,
    accessExpiresAt: Date.now() + (Number(t.expires_in) || 0) * 1e3,
    scope: t.scope || SCOPES.join(" ")
  };
}
async function refreshAccessToken(cred) {
  const meta = await discoverOAuth();
  const r = await httpJson({
    url: meta.tokenEndpoint,
    method: "POST",
    contentType: "application/x-www-form-urlencoded",
    body: formBody({
      grant_type: "refresh_token",
      client_id: cred.clientId,
      refresh_token: cred.refreshToken,
      resource: MCP_URL,
      scope: cred.scope || SCOPES.join(" ")
    })
  });
  if (r.status >= 400 || !r.json?.access_token) {
    const oauthErr = r.json?.error ?? "";
    if (oauthErr === "invalid_grant") {
      throw new Error("\u767B\u5F55\u5DF2\u5931\u6548\uFF0C\u8BF7\u91CD\u65B0\u767B\u5F55\u8BAF\u98DE\u5F55\u97F3\u7B14");
    }
    throw new Error(`\u5237\u65B0 Token \u5931\u8D25\uFF08HTTP ${r.status}\uFF09\uFF0C\u8BF7\u91CD\u8BD5`);
  }
  return { ...cred, ...buildCredentials(cred.clientId, r.json) };
}
var TokenManager = class {
  constructor(initial, onChange) {
    this.refreshing = null;
    this.cred = initial;
    this.onChange = onChange;
  }
  get credential() {
    return this.cred;
  }
  setCredential(cred) {
    this.cred = cred;
    this.refreshing = null;
  }
  async get(force = false) {
    if (!this.cred) {
      throw new Error("\u5C1A\u672A\u6388\u6743\uFF0C\u8BF7\u5148\u767B\u5F55\u8BAF\u98DE\u5F55\u97F3");
    }
    if (!force && this.cred.accessExpiresAt - Date.now() > 6e4) {
      return this.cred.accessToken;
    }
    if (!force && this.refreshing) {
      const c2 = await this.refreshing;
      return c2.accessToken;
    }
    const p = refreshAccessToken(this.cred).then((newCred) => {
      this.cred = newCred;
      this.refreshing = null;
      return this.onChange(newCred).then(() => newCred);
    }).catch((e) => {
      this.refreshing = null;
      throw e;
    });
    if (!force) {
      this.refreshing = p;
    }
    const c = await p;
    return c.accessToken;
  }
};

// src/settings.ts
var import_obsidian3 = require("obsidian");
var DEFAULT_SETTINGS = {
  syncFolder: "iFlytek \u5F55\u97F3",
  indexName: "\u5F55\u97F3\u7D22\u5F15",
  maxChars: 8e3,
  includeTranscript: true,
  includeSummary: true,
  keyword: "",
  limitDays: 0,
  deleteRemoved: false,
  autoSyncMinutes: 0,
  organizeByDate: true
};
var PluginSettingsTab = class extends import_obsidian3.PluginSettingTab {
  constructor(app, plugin) {
    super(app, plugin);
    this.plugin = plugin;
  }
  display() {
    const { containerEl } = this;
    containerEl.empty();
    new import_obsidian3.Setting(containerEl).setName("\u540C\u6B65\u6587\u4EF6\u5939").setDesc("\u5F55\u97F3\u7B14\u8BB0\u5C06\u4FDD\u5B58\u5230\u6B64\u6587\u4EF6\u5939\uFF08\u76F8\u5BF9\u4E8E\u5E93\u6839\u76EE\u5F55\uFF09").addText(
      (text) => text.setPlaceholder("iFlytek \u5F55\u97F3").setValue(this.plugin.settings.syncFolder).onChange(async (value) => {
        this.plugin.settings.syncFolder = value.trim() || "iFlytek \u5F55\u97F3";
        await this.plugin.saveSettings();
      })
    );
    new import_obsidian3.Setting(containerEl).setName("\u7D22\u5F15\u7B14\u8BB0\u540D").setDesc("\u4F1A\u5728\u540C\u6B65\u6587\u4EF6\u5939\u5185\u751F\u6210\u4E00\u4EFD\u5F55\u97F3\u7D22\u5F15").addText(
      (text) => text.setPlaceholder("\u5F55\u97F3\u7D22\u5F15").setValue(this.plugin.settings.indexName).onChange(async (value) => {
        this.plugin.settings.indexName = value.trim() || "\u5F55\u97F3\u7D22\u5F15";
        await this.plugin.saveSettings();
      })
    );
    new import_obsidian3.Setting(containerEl).setName("\u8F6C\u5199 / \u603B\u7ED3").setDesc("\u6BCF\u6761\u5F55\u97F3\u7B14\u8BB0\u91CC\u5199\u5165\u54EA\u4E9B\u5185\u5BB9").addToggle(
      (toggle) => toggle.setValue(this.plugin.settings.includeTranscript).onChange(async (value) => {
        this.plugin.settings.includeTranscript = value;
        await this.plugin.saveSettings();
      })
    ).addToggle(
      (toggle) => toggle.setValue(this.plugin.settings.includeSummary).onChange(async (value) => {
        this.plugin.settings.includeSummary = value;
        await this.plugin.saveSettings();
      })
    );
    new import_obsidian3.Setting(containerEl).setName("\u5355\u6BB5\u5B57\u7B26\u4E0A\u9650").setDesc("\u62C9\u53D6\u8F6C\u5199 / \u603B\u7ED3\u65F6\u6BCF\u6BB5\u7684\u6700\u5927\u5B57\u7B26\u6570\uFF081000\u201312000\uFF09").addText(
      (text) => text.setValue(String(this.plugin.settings.maxChars)).onChange(async (value) => {
        const n = parseInt(value, 10);
        this.plugin.settings.maxChars = Number.isFinite(n) ? Math.min(12e3, Math.max(1e3, n)) : 8e3;
        await this.plugin.saveSettings();
      })
    );
    new import_obsidian3.Setting(containerEl).setName("\u6587\u4EF6\u540D\u5173\u952E\u5B57").setDesc("\u4EC5\u540C\u6B65\u6587\u4EF6\u540D\u5305\u542B\u8BE5\u5173\u952E\u5B57\u7684\u5F55\u97F3\uFF08\u7559\u7A7A\u540C\u6B65\u5168\u90E8\uFF09").addText(
      (text) => text.setPlaceholder("\u4F8B\u5982\uFF1A\u4F1A\u8BAE").setValue(this.plugin.settings.keyword).onChange(async (value) => {
        this.plugin.settings.keyword = value.trim();
        await this.plugin.saveSettings();
      })
    );
    new import_obsidian3.Setting(containerEl).setName("\u65F6\u95F4\u8303\u56F4\uFF08\u5929\uFF09").setDesc("\u4EC5\u540C\u6B65\u6700\u8FD1 N \u5929\u521B\u5EFA\u7684\u5F55\u97F3\uFF080 \u8868\u793A\u5168\u90E8\uFF09").addText(
      (text) => text.setValue(String(this.plugin.settings.limitDays)).onChange(async (value) => {
        const n = parseInt(value, 10);
        this.plugin.settings.limitDays = Number.isFinite(n) && n > 0 ? n : 0;
        await this.plugin.saveSettings();
      })
    );
    new import_obsidian3.Setting(containerEl).setName("\u5220\u9664\u5DF2\u79FB\u9664\u7684\u7B14\u8BB0").setDesc("\u4E91\u7AEF\u5DF2\u4E0D\u5B58\u5728\u7684\u5F55\u97F3\uFF0C\u5176\u7B14\u8BB0\u662F\u5426\u5220\u9664\uFF08\u9ED8\u8BA4\u5173\u95ED\uFF0C\u5B89\u5168\u8D77\u89C1\uFF09").addToggle(
      (toggle) => toggle.setValue(this.plugin.settings.deleteRemoved).onChange(async (value) => {
        this.plugin.settings.deleteRemoved = value;
        await this.plugin.saveSettings();
      })
    );
    new import_obsidian3.Setting(containerEl).setName("\u81EA\u52A8\u540C\u6B65\uFF08\u5206\u949F\uFF09").setDesc("\u6BCF\u9694\u591A\u5C11\u5206\u949F\u81EA\u52A8\u540C\u6B65\u4E00\u6B21\uFF080 \u8868\u793A\u5173\u95ED\uFF09").addText(
      (text) => text.setValue(String(this.plugin.settings.autoSyncMinutes)).onChange(async (value) => {
        const n = parseInt(value, 10);
        this.plugin.settings.autoSyncMinutes = Number.isFinite(n) && n > 0 ? n : 0;
        await this.plugin.saveSettings();
        this.plugin.setupAutoSync();
      })
    );
    new import_obsidian3.Setting(containerEl).setName("\u6309\u65E5\u671F\u5206\u6587\u4EF6\u5939").setDesc("\u5F00\u542F\u540E\uFF0C\u5F55\u97F3\u7B14\u8BB0\u4F1A\u6309\u521B\u5EFA\u65E5\u671F\u5F52\u5165 YYYY-MM-DD \u5B50\u6587\u4EF6\u5939\uFF0C\u5426\u5219\u5E73\u94FA\u5728\u540C\u6B65\u6587\u4EF6\u5939").addToggle(
      (toggle) => toggle.setValue(this.plugin.settings.organizeByDate).onChange(async (value) => {
        this.plugin.settings.organizeByDate = value;
        await this.plugin.saveSettings();
      })
    );
  }
};

// src/sync.ts
var import_obsidian4 = require("obsidian");

// src/mcp.ts
var PROTOCOL_VERSION = "2026-07-28";
var MAX_PAGES = 1e4;
var McpError = class extends Error {
  constructor(code, retryable2, message) {
    super(message);
    this.code = code;
    this.retryable = retryable2;
    this.name = "McpError";
  }
};
function createMcpClient(mcpUrl, tokens) {
  return {
    async call(tool, args) {
      return rpc(mcpUrl, tool, args, tokens, true);
    }
  };
}
async function rpc(mcpUrl, tool, args, tokens, retryAuth) {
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
    throw new Error("\u6388\u6743\u5DF2\u5931\u6548\uFF0C\u8BF7\u91CD\u65B0\u767B\u5F55\u8BAF\u98DE\u5F55\u97F3\u7B14");
  }
  if (r.status === 403) {
    throw new Error("\u5F53\u524D\u8D26\u53F7\u6CA1\u6709\u8BFB\u53D6\u5F55\u97F3\u7684\u6743\u9650");
  }
  if (r.status >= 400) {
    throw new Error(`\u5F55\u97F3\u670D\u52A1\u8BF7\u6C42\u5931\u8D25\uFF08HTTP ${r.status}\uFF09`);
  }
  const resp = r.json;
  if (!resp || resp.jsonrpc !== "2.0" || resp.id !== id) {
    throw new McpError("INVALID_RESPONSE", true, "\u670D\u52A1\u54CD\u5E94\u4E0E\u8BF7\u6C42\u4E0D\u5339\u914D");
  }
  if (resp.error) {
    throw new McpError(
      String(resp.error.code ?? "MCP_ERROR"),
      false,
      resp.error.message || "MCP \u534F\u8BAE\u8C03\u7528\u5931\u8D25"
    );
  }
  const result = resp.result;
  if (result?.isError) {
    const meta = result._meta ?? {};
    const detail = meta["com.iflytek.recorder.mcp/error"] ?? {};
    const code = String(detail.errorCode ?? result.errorCode ?? "TOOL_ERROR");
    const retryable2 = !!detail.retryable;
    const message = String(detail.message ?? result.errorCode ?? "\u5F55\u97F3\u67E5\u8BE2\u5931\u8D25");
    throw new McpError(code, retryable2, message);
  }
  const data = result?.structuredContent;
  if (!data || typeof data !== "object") {
    throw new McpError("INVALID_RESPONSE", true, "\u670D\u52A1\u672A\u8FD4\u56DE\u6709\u6548\u6570\u636E");
  }
  return data;
}
async function listRecordings(client, filter = {}) {
  const out = [];
  const seen = /* @__PURE__ */ new Set();
  let cursor;
  for (let page = 0; page < MAX_PAGES; page++) {
    const args = { pageSize: 100 };
    if (filter.keyword)
      args.keyword = filter.keyword;
    if (filter.createdFrom)
      args.createdFrom = filter.createdFrom;
    if (filter.createdTo)
      args.createdTo = filter.createdTo;
    if (cursor)
      args.cursor = cursor;
    const p = await client.call("search_recordings", args);
    for (const rec of p.recordings ?? []) {
      if (rec?.recordingId && !seen.has(rec.recordingId)) {
        seen.add(rec.recordingId);
        out.push(rec);
      }
    }
    if (!p.hasMore)
      break;
    if (!p.nextCursor) {
      throw new McpError("INVALID_RESPONSE", true, "\u5F55\u97F3\u5217\u8868\u7F3A\u5C11\u4E0B\u4E00\u9875\u6E38\u6807");
    }
    cursor = p.nextCursor;
  }
  return out;
}
async function getTranscript(client, recordingId, maxChars) {
  let cursor;
  const segments = [];
  let contentVersion = "";
  let format = "structured_segments";
  let segmentOffset;
  for (let page = 0; page < MAX_PAGES; page++) {
    const args = { recordingId, maxChars };
    if (cursor)
      args.cursor = cursor;
    const p = await client.call("get_transcript", args);
    if (page === 0) {
      contentVersion = p.contentVersion;
      format = p.format;
      segmentOffset = p.segmentOffset;
    } else if (p.contentVersion !== contentVersion) {
      throw new McpError("CONTENT_CHANGED", false, "\u8F6C\u5199\u5185\u5BB9\u5DF2\u66F4\u65B0\uFF0C\u8BF7\u91CD\u65B0\u540C\u6B65");
    }
    segments.push(...p.segments ?? []);
    if (!p.hasMore)
      break;
    if (!p.nextCursor) {
      throw new McpError("INVALID_RESPONSE", true, "\u8F6C\u5199\u5206\u9875\u7F3A\u5C11\u4E0B\u4E00\u9875\u6E38\u6807");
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
async function getSummary(client, recordingId, maxChars) {
  let cursor;
  const parts = [];
  let contentVersion = "";
  let format = "markdown";
  for (let page = 0; page < MAX_PAGES; page++) {
    const args = { recordingId, maxChars };
    if (cursor)
      args.cursor = cursor;
    const p = await client.call("get_summary", args);
    if (page === 0) {
      contentVersion = p.contentVersion;
      format = p.format;
    } else if (p.contentVersion !== contentVersion) {
      throw new McpError("CONTENT_CHANGED", false, "\u603B\u7ED3\u5185\u5BB9\u5DF2\u66F4\u65B0\uFF0C\u8BF7\u91CD\u65B0\u540C\u6B65");
    }
    if (p.text)
      parts.push(p.text);
    if (!p.hasMore)
      break;
    if (!p.nextCursor) {
      throw new McpError("INVALID_RESPONSE", true, "\u603B\u7ED3\u5206\u9875\u7F3A\u5C11\u4E0B\u4E00\u9875\u6E38\u6807");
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

// src/notes.ts
function sanitizeFileName(name) {
  let s = (name ?? "").replace(/[\\/:*?"<>|]/g, " ").replace(/[\u0000-\u001f]/g, "").replace(/\s+/g, " ").replace(/^\.+/, "").trim();
  if (!s)
    s = "\u672A\u547D\u540D";
  if (s.length > 120)
    s = s.slice(0, 120);
  return s;
}
function formatDuration(seconds) {
  if (!Number.isFinite(seconds) || seconds < 0)
    return "0:00";
  const total = Math.round(seconds);
  const h = Math.floor(total / 3600);
  const m = Math.floor(total % 3600 / 60);
  const s = total % 60;
  const mm = h > 0 ? String(m).padStart(2, "0") : String(m);
  const ss = String(s).padStart(2, "0");
  return h > 0 ? `${h}:${mm}:${ss}` : `${m}:${ss}`;
}
function pad(n) {
  return String(n).padStart(2, "0");
}
function localDateTime(iso) {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime()))
    return iso;
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
}
function dateOnly(iso) {
  return localDateTime(iso).slice(0, 10);
}
function escapeYaml(s) {
  return (s ?? "").replace(/\\/g, "\\\\").replace(/"/g, '\\"');
}
function demoteHeadings(markdown) {
  return markdown.split("\n").map((line) => /^#{1,6}\s+/.test(line) ? `#${line}` : line).join("\n");
}
function cleanSummary(markdown) {
  const text = (markdown ?? "").trim();
  if (!text)
    return "";
  const lines = text.split("\n");
  let body = lines;
  if (lines.length && /^#\s+/.test(lines[0])) {
    body = lines.slice(1);
    while (body.length && body[0].trim() === "")
      body.shift();
  }
  return demoteHeadings(body.join("\n").trim());
}
function formatTranscript(segments) {
  const lines = [];
  for (const seg of segments ?? []) {
    const text = (seg.text ?? "").trim();
    if (!text)
      continue;
    const who = seg.speakerName || seg.speakerId;
    lines.push(who ? `**${who}**\uFF1A${text}` : text);
    lines.push("");
  }
  return lines.join("\n").trim();
}
function buildNote(rec, transcriptText, summaryText, opts) {
  const lines = [];
  lines.push("---");
  lines.push('type: "iflytek-recording"');
  lines.push(`recordingId: "${rec.recordingId}"`);
  lines.push(`title: "${escapeYaml(rec.title)}"`);
  lines.push(`createdAt: "${rec.createdAt}"`);
  lines.push(`updatedAt: "${rec.updatedAt}"`);
  lines.push(`durationSeconds: ${Number.isFinite(rec.durationSeconds) ? rec.durationSeconds : 0}`);
  lines.push(`transcriptStatus: "${rec.transcriptStatus}"`);
  lines.push(`syncedAt: "${(/* @__PURE__ */ new Date()).toISOString()}"`);
  lines.push("---");
  lines.push("");
  lines.push(`# ${rec.title}`);
  lines.push("");
  lines.push(`> \u65F6\u957F ${formatDuration(rec.durationSeconds)} \xB7 \u521B\u5EFA\u4E8E ${localDateTime(rec.createdAt)}`);
  lines.push("");
  if (opts.includeSummary && summaryText) {
    lines.push("## \u603B\u7ED3");
    lines.push("");
    lines.push(summaryText);
    lines.push("");
  }
  if (opts.includeTranscript && transcriptText) {
    lines.push("## \u8F6C\u5199");
    lines.push("");
    lines.push(transcriptText);
    lines.push("");
  }
  return lines.join("\n");
}
function transcriptLabel(rec) {
  if (rec.transcriptAvailable)
    return "\u5DF2\u8F6C\u5199";
  if (rec.transcriptStatus === "transcribe_failed")
    return "\u8F6C\u5199\u5931\u8D25";
  if (["transcribing", "processing", "pending"].includes(rec.transcriptStatus ?? ""))
    return "\u8F6C\u5199\u4E2D";
  return "\u672A\u8F6C\u5199";
}
function buildIndex(rows, syncedAt) {
  const lines = [];
  lines.push("---");
  lines.push('type: "iflytek-recording-index"');
  lines.push(`syncedAt: "${syncedAt}"`);
  lines.push("---");
  lines.push("");
  lines.push("# \u8BAF\u98DE\u5F55\u97F3\u7D22\u5F15");
  lines.push("");
  lines.push(`\u5171 ${rows.length} \u6761\u5F55\u97F3 \xB7 \u4E0A\u6B21\u540C\u6B65 ${localDateTime(syncedAt)}`);
  lines.push("");
  lines.push("| \u65E5\u671F | \u5F55\u97F3 | \u65F6\u957F | \u8F6C\u5199 |");
  lines.push("| --- | --- | --- | --- |");
  for (const row of rows) {
    lines.push(
      `| ${dateOnly(row.rec.createdAt)} | [[${row.noteName.replace(/\|/g, "\\|")}]] | ${formatDuration(row.rec.durationSeconds)} | ${transcriptLabel(row.rec)} |`
    );
  }
  lines.push("");
  return lines.join("\n");
}

// src/sync.ts
function basenameNoExt(filePath) {
  const seg = filePath.split("/").filter(Boolean).pop() ?? filePath;
  return seg.replace(/\.md$/i, "");
}
async function ensureFolder(vault, folderPath) {
  const norm = (0, import_obsidian4.normalizePath)(folderPath);
  if (!norm || norm === "/")
    return;
  const parts = norm.split("/").filter(Boolean);
  let current = "";
  for (const part of parts) {
    current = current ? `${current}/${part}` : part;
    const existing = vault.getAbstractFileByPath(current);
    if (!existing) {
      await vault.createFolder(current);
    } else if (!(existing instanceof import_obsidian4.TFolder)) {
      throw new Error(`\u8DEF\u5F84\u51B2\u7A81\uFF1A${current}`);
    }
  }
}
async function retryable(fn, attempts = 2) {
  let lastErr;
  for (let i = 0; i <= attempts; i++) {
    try {
      return await fn();
    } catch (e) {
      lastErr = e;
      if (e instanceof McpError && e.retryable && i < attempts) {
        await new Promise((r) => setTimeout(r, 600 * (i + 1)));
        continue;
      }
      throw e;
    }
  }
  throw lastErr;
}
async function runSync(plugin, onProgress) {
  const result = {
    total: 0,
    created: 0,
    updated: 0,
    unchanged: 0,
    removed: 0,
    failed: 0,
    pending: 0,
    errors: []
  };
  const cred = plugin.tokenManager.credential;
  if (!cred) {
    result.errors.push("\u5C1A\u672A\u6388\u6743\uFF0C\u8BF7\u5148\u6267\u884C\u300C\u767B\u5F55\u8BAF\u98DE\u5F55\u97F3\u300D");
    return result;
  }
  const client = createMcpClient(cred.mcpUrl, plugin.tokenManager);
  const settings = plugin.settings;
  const filter = {};
  if (settings.keyword)
    filter.keyword = settings.keyword;
  if (settings.limitDays > 0) {
    filter.createdFrom = new Date(Date.now() - settings.limitDays * 864e5).toISOString();
  }
  let recordings;
  try {
    recordings = await retryable(() => listRecordings(client, filter));
  } catch (err) {
    result.errors.push(`\u83B7\u53D6\u5F55\u97F3\u5217\u8868\u5931\u8D25\uFF1A${err?.message ?? String(err)}`);
    return result;
  }
  result.total = recordings.length;
  const synced = plugin.data.synced ?? {};
  const doingFullSync = !settings.keyword && settings.limitDays === 0;
  const folderPath = (0, import_obsidian4.normalizePath)(settings.syncFolder);
  await ensureFolder(plugin.app.vault, folderPath);
  const taken = /* @__PURE__ */ new Map();
  for (const [rid, entry] of Object.entries(synced)) {
    const base = basenameNoExt(entry.filePath);
    if (!taken.has(base))
      taken.set(base, rid);
  }
  const indexBase = sanitizeFileName(settings.indexName);
  for (const child of plugin.app.vault.getFiles()) {
    if (!child.path.startsWith(`${folderPath}/`))
      continue;
    if (child.basename === indexBase)
      continue;
    const base = basenameNoExt(child.path);
    if (!taken.has(base))
      taken.set(base, child.path);
  }
  let done = 0;
  for (const rec of recordings) {
    done++;
    onProgress?.(done, result.total);
    const existing = synced[rec.recordingId];
    let base = existing?.filePath ? basenameNoExt(existing.filePath) : `${dateOnly(rec.createdAt)} ${sanitizeFileName(rec.title)}`;
    if (taken.has(base) && taken.get(base) !== rec.recordingId && taken.get(base) !== existing?.filePath) {
      base = `${base}-${rec.recordingId.slice(-6)}`;
    }
    taken.set(base, rec.recordingId);
    let filePath;
    if (settings.organizeByDate) {
      const subPath = (0, import_obsidian4.normalizePath)(`${folderPath}/${dateOnly(rec.createdAt)}`);
      await ensureFolder(plugin.app.vault, subPath);
      filePath = (0, import_obsidian4.normalizePath)(`${subPath}/${base}.md`);
    } else {
      filePath = (0, import_obsidian4.normalizePath)(`${folderPath}/${base}.md`);
    }
    if (settings.organizeByDate && existing?.filePath && existing.filePath !== filePath) {
      const oldFile = plugin.app.vault.getAbstractFileByPath(existing.filePath);
      if (oldFile instanceof import_obsidian4.TFile && !plugin.app.vault.getAbstractFileByPath(filePath)) {
        await plugin.app.fileManager.renameFile(oldFile, filePath);
      }
    }
    const changed = !existing || existing.updatedAt !== rec.updatedAt;
    const believedTranscribed = !!existing?.transcriptAvailable;
    const needsContent = changed || settings.includeTranscript && !believedTranscribed;
    if (believedTranscribed) {
      rec.transcriptAvailable = true;
      if (!rec.transcriptStatus || ["transcribing", "processing", "pending"].includes(rec.transcriptStatus)) {
        rec.transcriptStatus = "transcribe_success";
      }
    }
    let transcriptText = "";
    let summaryText = "";
    let fetchFailed = false;
    let discoveredTranscript = false;
    let pendingTranscribe = false;
    if (needsContent) {
      try {
        const isFailed = rec.transcriptStatus === "transcribe_failed";
        if (settings.includeTranscript && !isFailed) {
          try {
            const t = await retryable(() => getTranscript(client, rec.recordingId, settings.maxChars));
            transcriptText = formatTranscript(t.segments ?? []);
            if (transcriptText) {
              rec.transcriptAvailable = true;
              rec.transcriptStatus = "transcribe_success";
              if (!believedTranscribed)
                discoveredTranscript = true;
            }
          } catch (e) {
            if (e instanceof McpError && e.code === "CONTENT_NOT_AVAILABLE") {
              transcriptText = "";
              pendingTranscribe = true;
            } else {
              throw e;
            }
          }
        }
        if (settings.includeSummary && (rec.transcriptAvailable || transcriptText)) {
          try {
            const s = await retryable(() => getSummary(client, rec.recordingId, settings.maxChars));
            summaryText = cleanSummary(s.text);
          } catch (e) {
            if (e instanceof McpError && e.code === "CONTENT_NOT_AVAILABLE") {
              summaryText = "";
            } else {
              throw e;
            }
          }
        }
      } catch (err) {
        fetchFailed = true;
        result.failed++;
        result.errors.push(`\u300A${rec.title}\u300B\u5185\u5BB9\u83B7\u53D6\u5931\u8D25\uFF1A${err?.message ?? String(err)}`);
      }
    }
    if (fetchFailed)
      continue;
    if (pendingTranscribe && !rec.transcriptAvailable)
      result.pending++;
    const content = buildNote(rec, transcriptText, summaryText, {
      includeTranscript: settings.includeTranscript,
      includeSummary: settings.includeSummary
    });
    const file = plugin.app.vault.getAbstractFileByPath(filePath);
    if (file instanceof import_obsidian4.TFile) {
      const wouldDowngrade = settings.includeTranscript && believedTranscribed && !transcriptText;
      if (wouldDowngrade) {
        const pathChanged = !!existing?.filePath && existing.filePath !== filePath;
        if (pathChanged) {
          synced[rec.recordingId] = snapshot(rec, filePath);
          result.updated++;
        } else {
          result.unchanged++;
        }
        continue;
      }
      if (changed || discoveredTranscript) {
        await plugin.app.vault.modify(file, content);
        result.updated++;
      } else {
        result.unchanged++;
      }
    } else if (file) {
      result.failed++;
      result.errors.push(`\u300A${rec.title}\u300B\u8DEF\u5F84\u51B2\u7A81\uFF1A${filePath}`);
      continue;
    } else {
      await plugin.app.vault.create(filePath, content);
      result.created++;
    }
    synced[rec.recordingId] = snapshot(rec, filePath);
  }
  if (doingFullSync && settings.deleteRemoved) {
    const currentIds = new Set(recordings.map((r) => r.recordingId));
    for (const [rid, entry] of Object.entries(synced)) {
      if (currentIds.has(rid))
        continue;
      const file = plugin.app.vault.getAbstractFileByPath(entry.filePath);
      if (file instanceof import_obsidian4.TFile) {
        await plugin.app.vault.delete(file);
        result.removed++;
      }
      delete synced[rid];
    }
  }
  const indexRows = Object.values(synced).map((entry) => ({
    rec: {
      recordingId: entry.recordingId,
      title: entry.title,
      durationSeconds: entry.durationSeconds,
      transcriptStatus: entry.transcriptStatus,
      transcriptAvailable: entry.transcriptAvailable,
      createdAt: entry.createdAt,
      updatedAt: entry.updatedAt
    },
    noteName: basenameNoExt(entry.filePath),
    included: true
  })).sort((a, b) => a.rec.createdAt < b.rec.createdAt ? 1 : -1);
  const indexContent = buildIndex(indexRows, (/* @__PURE__ */ new Date()).toISOString());
  const indexPath = (0, import_obsidian4.normalizePath)(`${folderPath}/${sanitizeFileName(settings.indexName)}.md`);
  const indexFile = plugin.app.vault.getAbstractFileByPath(indexPath);
  if (indexFile instanceof import_obsidian4.TFile) {
    await plugin.app.vault.modify(indexFile, indexContent);
  } else if (!indexFile) {
    await plugin.app.vault.create(indexPath, indexContent);
  }
  plugin.data.synced = synced;
  await plugin.saveData(plugin.data);
  return result;
}
function snapshot(rec, filePath) {
  return {
    recordingId: rec.recordingId,
    updatedAt: rec.updatedAt,
    filePath,
    title: rec.title,
    createdAt: rec.createdAt,
    durationSeconds: rec.durationSeconds,
    transcriptStatus: rec.transcriptStatus,
    transcriptAvailable: rec.transcriptAvailable
  };
}

// src/main.ts
var PENDING_AUTH_VERSION = 2;
var POLL_MARGIN_MS = 1e3;
var IflytekSyncPlugin = class extends import_obsidian5.Plugin {
  constructor() {
    super(...arguments);
    this.data = {};
    this.settings = { ...DEFAULT_SETTINGS };
    this.statusBarEl = null;
    this.autoSyncTimer = null;
    this.pendingRetryTimer = null;
    this.pendingRetryCount = 0;
    this.syncing = false;
    this.debugLines = [];
    this.activeFlow = null;
    this.flowExpiresAt = 0;
    this.authPollTimer = null;
    this.authInProgress = false;
    this.authModal = null;
  }
  async onload() {
    const loaded = await this.loadData();
    this.data = loaded ?? {};
    this.settings = Object.assign({}, DEFAULT_SETTINGS, this.data.settings ?? {});
    this.tokenManager = new TokenManager(this.data.credentials ?? null, async (cred) => {
      this.data.credentials = cred ?? void 0;
      await this.saveData(this.data);
      this.refreshIndicator();
    });
    try {
      const existing = await this.app.vault.adapter.read(`${this.manifest.dir}/auth-debug.log`);
      this.debugLines = existing.split("\n").filter(Boolean);
    } catch {
      this.debugLines = [];
    }
    setDebugLog((line) => this.writeDebugLine(line));
    this.writeDebugLine("--- \u63D2\u4EF6\u52A0\u8F7D ---");
    const ribbonEl = this.addRibbonIcon("mic", "\u540C\u6B65\u8BAF\u98DE\u5F55\u97F3", () => void this.syncCommand());
    ribbonEl.empty();
    ribbonEl.createEl("img", {
      attr: {
        src: LOGO_DATA_URI,
        style: "height:18px;width:20px;object-fit:contain;"
      }
    });
    this.statusBarEl = this.addStatusBarItem();
    this.refreshIndicator();
    this.addCommand({
      id: "sync",
      name: "\u540C\u6B65\u5F55\u97F3",
      callback: () => void this.syncCommand()
    });
    this.addCommand({
      id: "login",
      name: "\u767B\u5F55\u8BAF\u98DE\u5F55\u97F3",
      callback: () => this.openAuth()
    });
    this.addCommand({
      id: "logout",
      name: "\u6E05\u9664\u6388\u6743",
      callback: () => void this.logout()
    });
    this.addSettingTab(new PluginSettingsTab(this.app, this));
    this.setupAutoSync();
    void this.resumePendingAuth();
  }
  onunload() {
    if (this.autoSyncTimer !== null) {
      window.clearInterval(this.autoSyncTimer);
      this.autoSyncTimer = null;
    }
    if (this.pendingRetryTimer !== null) {
      window.clearTimeout(this.pendingRetryTimer);
      this.pendingRetryTimer = null;
    }
    if (this.authPollTimer !== null) {
      window.clearTimeout(this.authPollTimer);
      this.authPollTimer = null;
    }
  }
  async saveSettings() {
    this.data.settings = this.settings;
    await this.saveData(this.data);
  }
  setupAutoSync() {
    if (this.autoSyncTimer !== null) {
      window.clearInterval(this.autoSyncTimer);
      this.autoSyncTimer = null;
    }
    if (this.settings.autoSyncMinutes > 0) {
      const id = window.setInterval(() => void this.syncCommand(), this.settings.autoSyncMinutes * 6e4);
      this.autoSyncTimer = id;
      this.registerInterval(id);
    }
  }
  openAuth() {
    if (this.activeFlow && this.flowExpiresAt > Date.now() && this.activeFlow.verificationUriComplete) {
      this.showAuthModal(this.activeFlow, "\u5DF2\u4E3A\u4F60\u4FDD\u7559\u4E4B\u524D\u7684\u6388\u6743\u94FE\u63A5\uFF0C\u8BF7\u7EE7\u7EED\u7528\u5B83\uFF08\u4FDD\u6301\u5E94\u7528\u6253\u5F00\uFF0C\u6388\u6743\u4F1A\u81EA\u52A8\u5B8C\u6210\uFF09\u3002");
      return;
    }
    if (this.authInProgress)
      return;
    void this.startAuthFlow();
  }
  async startAuthFlow(existingClientId) {
    this.authInProgress = true;
    try {
      const flow = await startDeviceFlow(existingClientId);
      this.activeFlow = flow;
      this.flowExpiresAt = Date.now() + (flow.expiresIn || 600) * 1e3;
      this.data.clientId = flow.clientId;
      this.data.pendingAuth = {
        v: PENDING_AUTH_VERSION,
        deviceCode: flow.deviceCode,
        clientId: flow.clientId,
        tokenEndpoint: flow.tokenEndpoint,
        interval: flow.interval || 5,
        expiresAt: this.flowExpiresAt,
        userCode: flow.userCode,
        verificationUriComplete: flow.verificationUriComplete
      };
      await this.saveData(this.data);
      this.writeDebugLine(`\u5F00\u59CB\u6388\u6743 user_code=${flow.userCode} uri=${flow.verificationUriComplete}`);
      this.showAuthModal(flow, "\u8BF7\u590D\u5236\u94FE\u63A5\u5230\u6D4F\u89C8\u5668\u767B\u5F55\u5E76\u786E\u8BA4\u6388\u6743\uFF0C\u5B8C\u6210\u540E\u4FDD\u6301 Obsidian \u6253\u5F00\u5373\u53EF\u81EA\u52A8\u5B8C\u6210\u3002");
      this.startAuthPolling(flow);
    } catch (err) {
      this.authInProgress = false;
      new import_obsidian5.Notice(`\u6388\u6743\u542F\u52A8\u5931\u8D25\uFF1A${err?.message ?? String(err)}`, 1e4);
      console.error("[iflytek] \u6388\u6743\u542F\u52A8\u5931\u8D25", err);
    }
  }
  showAuthModal(flow, statusText) {
    this.authModal?.close();
    this.authModal = new AuthModal(this.app, flow, statusText, () => {
    });
    this.authModal.open();
  }
  startAuthPolling(flow) {
    const schedule = (delayMs) => {
      this.authPollTimer = window.setTimeout(tick, Math.max(1e3, delayMs));
    };
    const tick = async () => {
      if (!this.activeFlow || this.activeFlow.deviceCode !== flow.deviceCode)
        return;
      let result;
      try {
        result = await pollDeviceToken(flow);
      } catch (err) {
        result = { kind: "error", message: err?.message ?? String(err) };
      }
      if (!this.activeFlow || this.activeFlow.deviceCode !== flow.deviceCode)
        return;
      if (result.kind === "success") {
        await this.finishAuth(flow, result.credentials);
        return;
      }
      if (result.kind === "denied" || result.kind === "expired") {
        await this.finishAuth(flow, null, result.message);
        return;
      }
      if (result.kind === "error") {
        console.warn("[iflytek] \u8F6E\u8BE2\u51FA\u9519\uFF08\u7EE7\u7EED\uFF09", result.message);
      }
      if (result.kind === "pending" && result.slowDown) {
        flow.interval = (flow.interval || 5) + 5;
        if (this.data.pendingAuth && this.data.pendingAuth.deviceCode === flow.deviceCode) {
          this.data.pendingAuth.interval = flow.interval;
          void this.saveData(this.data);
        }
        this.writeDebugLine(`\u670D\u52A1\u7AEF\u8981\u6C42\u653E\u6162\u8F6E\u8BE2\uFF0C\u95F4\u9694\u8C03\u6574\u4E3A ${flow.interval}s`);
      }
      schedule((flow.interval || 5) * 1e3 + POLL_MARGIN_MS);
    };
    schedule((flow.interval || 5) * 1e3 + POLL_MARGIN_MS);
  }
  async finishAuth(flow, cred, errorMsg) {
    if (this.activeFlow?.deviceCode === flow.deviceCode) {
      this.activeFlow = null;
      this.flowExpiresAt = 0;
    }
    if (this.authPollTimer !== null) {
      window.clearTimeout(this.authPollTimer);
      this.authPollTimer = null;
    }
    this.authModal?.close();
    this.authModal = null;
    this.authInProgress = false;
    if (cred) {
      this.tokenManager.setCredential(cred);
      this.data.credentials = cred;
      this.data.pendingAuth = void 0;
      await this.saveData(this.data);
      this.refreshIndicator();
      new import_obsidian5.Notice("\u8BAF\u98DE\u6388\u6743\u6210\u529F", 5e3);
      console.log("[iflytek] \u6388\u6743\u6210\u529F\uFF0C\u5DF2\u4FDD\u5B58\u51ED\u8BC1");
      window.setTimeout(() => void this.syncCommand(), 600);
    } else {
      this.data.pendingAuth = void 0;
      await this.saveData(this.data);
      this.refreshIndicator();
      new import_obsidian5.Notice(`\u6388\u6743\u5931\u8D25\uFF1A${errorMsg ?? "\u672A\u77E5\u9519\u8BEF"}`, 1e4);
    }
  }
  async resumePendingAuth() {
    const p = this.data.pendingAuth;
    if (!p)
      return;
    if (p.v !== PENDING_AUTH_VERSION) {
      this.data.pendingAuth = void 0;
      this.data.clientId = void 0;
      await this.saveData(this.data);
      this.writeDebugLine("\u4E22\u5F03\u65E7\u7248\u5F85\u6388\u6743\u8BB0\u5F55\uFF0C\u8BF7\u91CD\u65B0\u767B\u5F55");
      return;
    }
    if (p.expiresAt <= Date.now()) {
      this.data.pendingAuth = void 0;
      await this.saveData(this.data);
      return;
    }
    const flow = {
      verificationUri: p.verificationUriComplete,
      verificationUriComplete: p.verificationUriComplete,
      userCode: p.userCode,
      expiresIn: Math.floor((p.expiresAt - Date.now()) / 1e3),
      interval: p.interval || 5,
      clientId: p.clientId,
      deviceCode: p.deviceCode,
      tokenEndpoint: p.tokenEndpoint
    };
    this.activeFlow = flow;
    this.flowExpiresAt = p.expiresAt;
    this.writeDebugLine(`\u6062\u590D\u672A\u5B8C\u6210\u7684\u6388\u6743 user_code=${p.userCode}`);
    new import_obsidian5.Notice(`\u6B63\u5728\u7B49\u5F85\u8BAF\u98DE\u6388\u6743\u5B8C\u6210\uFF08\u7528\u6237\u7801 ${p.userCode || "?"}\uFF09\u2026`, 6e3);
    this.startAuthPolling(flow);
  }
  async logout() {
    this.tokenManager.setCredential(null);
    this.data.credentials = void 0;
    await this.saveData(this.data);
    this.refreshIndicator();
    new import_obsidian5.Notice("\u5DF2\u6E05\u9664\u672C\u5730\u6388\u6743");
  }
  async syncCommand() {
    if (this.syncing) {
      new import_obsidian5.Notice("\u6B63\u5728\u540C\u6B65\u4E2D\uFF0C\u8BF7\u7A0D\u5019");
      return;
    }
    if (!this.tokenManager.credential) {
      new import_obsidian5.Notice("\u5C1A\u672A\u6388\u6743\uFF0C\u8BF7\u5148\u767B\u5F55\u8BAF\u98DE\u5F55\u97F3");
      this.openAuth();
      return;
    }
    this.syncing = true;
    this.setStatus("\u540C\u6B65\u4E2D\u2026");
    try {
      const res = await runSync(this, (done, total) => this.setStatus(`\u540C\u6B65\u4E2D ${done}/${total}\u2026`));
      if (res.total === 0 && res.errors.length) {
        const firstError = res.errors[0] || "";
        new import_obsidian5.Notice(`\u540C\u6B65\u5931\u8D25\uFF1A${firstError}`, 1e4);
        if (firstError.includes("\u91CD\u65B0\u767B\u5F55\u8BAF\u98DE\u5F55\u97F3\u7B14") || firstError.includes("\u767B\u5F55\u5DF2\u5931\u6548")) {
          this.openAuth();
        }
      } else {
        const parts = [];
        if (res.created)
          parts.push(`\u65B0\u589E ${res.created}`);
        if (res.updated)
          parts.push(`\u66F4\u65B0 ${res.updated}`);
        if (res.unchanged)
          parts.push(`\u672A\u53D8 ${res.unchanged}`);
        if (res.removed)
          parts.push(`\u5220\u9664 ${res.removed}`);
        if (res.failed)
          parts.push(`\u5931\u8D25 ${res.failed}`);
        new import_obsidian5.Notice(`\u540C\u6B65\u5B8C\u6210\uFF1A${parts.join("\uFF0C") || "\u6682\u65E0\u53D8\u5316"}`);
      }
      if (res.pending > 0) {
        new import_obsidian5.Notice(`\u6709 ${res.pending} \u6761\u5F55\u97F3\u6B63\u5728\u8F6C\u5199\u4E2D\uFF0C\u5C06\u81EA\u52A8\u91CD\u8BD5`, 5e3);
        this.schedulePendingRetry();
      } else {
        this.pendingRetryCount = 0;
      }
      if (res.errors.length) {
        console.warn("\u8BAF\u98DE\u5F55\u97F3\u540C\u6B65\u9519\u8BEF", res.errors);
        const authFailure = res.errors.some(
          (err) => err.includes("\u91CD\u65B0\u767B\u5F55\u8BAF\u98DE\u5F55\u97F3\u7B14") || err.includes("\u767B\u5F55\u5DF2\u5931\u6548")
        );
        if (authFailure)
          this.openAuth();
        if (res.failed) {
          new import_obsidian5.Notice(`\u6709 ${res.failed} \u6761\u5F55\u97F3\u5931\u8D25\uFF0C\u8BE6\u60C5\u89C1\u63A7\u5236\u53F0`, 8e3);
        }
      }
    } catch (err) {
      new import_obsidian5.Notice(`\u540C\u6B65\u5931\u8D25\uFF1A${err?.message ?? String(err)}`, 1e4);
    } finally {
      this.syncing = false;
      this.refreshIndicator();
    }
  }
  schedulePendingRetry() {
    if (this.pendingRetryTimer !== null)
      return;
    if (this.pendingRetryCount >= 5)
      return;
    this.pendingRetryCount++;
    this.pendingRetryTimer = window.setTimeout(() => {
      this.pendingRetryTimer = null;
      void this.syncCommand();
    }, 3e4);
  }
  refreshIndicator() {
    if (!this.statusBarEl)
      return;
    this.statusBarEl.setText(this.tokenManager?.credential ? "\u8BAF\u98DE\uFF1A\u5DF2\u8FDE\u63A5" : "\u8BAF\u98DE\uFF1A\u672A\u767B\u5F55");
  }
  setStatus(text) {
    if (this.statusBarEl)
      this.statusBarEl.setText(text);
  }
  writeDebugLine(line) {
    this.debugLines.push(`[${(/* @__PURE__ */ new Date()).toISOString()}] ${line}`);
    if (this.debugLines.length > 500)
      this.debugLines = this.debugLines.slice(-500);
    void this.flushDebug();
  }
  async flushDebug() {
    try {
      const path = `${this.manifest.dir}/auth-debug.log`;
      await this.app.vault.adapter.write(path, this.debugLines.join("\n") + "\n");
    } catch {
    }
  }
};
var main_default = IflytekSyncPlugin;
