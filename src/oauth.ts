import { debugNote, formBody, httpJson } from "./http";

export interface Credentials {
  environment: "prod";
  issuer: string;
  mcpUrl: string;
  clientId: string;
  accessToken: string;
  refreshToken: string;
  accessExpiresAt: number;
  scope: string;
}

export interface OAuthMeta {
  registrationEndpoint: string;
  tokenEndpoint: string;
  deviceAuthorizationEndpoint: string;
}

export interface DeviceFlow {
  verificationUri: string;
  verificationUriComplete: string;
  userCode: string;
  expiresIn: number;
  interval: number;
  clientId: string;
  deviceCode: string;
  tokenEndpoint: string;
}

export type PollDeviceTokenResult =
  | { kind: "success"; credentials: Credentials }
  | { kind: "pending"; slowDown: boolean }
  | { kind: "denied" | "expired" | "error"; message: string };

export const ISSUER = "https://api.iflyrecorder.com";
export const MCP_URL = "https://api.iflyrecorder.com/mcp";
export const SCOPES = ["recordings:read", "transcripts:read", "summaries:read"];
const CLIENT_NAME = "讯飞录音笔";
const DEVICE_GRANT = "urn:ietf:params:oauth:grant-type:device_code";

export async function discoverOAuth(): Promise<OAuthMeta> {
  const r = await httpJson({ url: `${ISSUER}/.well-known/oauth-authorization-server` });
  if (r.status < 200 || r.status >= 300 || !r.json) {
    throw new Error(`无法获取 OAuth 授权元数据（HTTP ${r.status}）`);
  }

  const m = r.json;
  if (!m.registration_endpoint || !m.token_endpoint || !m.device_authorization_endpoint) {
    throw new Error("授权服务不支持设备授权");
  }

  return {
    registrationEndpoint: m.registration_endpoint,
    tokenEndpoint: m.token_endpoint,
    deviceAuthorizationEndpoint: m.device_authorization_endpoint
  };
}

async function registerClientIfNeeded(meta: OAuthMeta, existingClientId?: string): Promise<string> {
  if (existingClientId) return existingClientId;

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
    throw new Error(`OAuth 客户端注册失败（HTTP ${reg.status}）`);
  }

  return reg.json.client_id;
}

export async function startDeviceFlow(existingClientId?: string): Promise<DeviceFlow> {
  const meta = await discoverOAuth();
  let clientId = await registerClientIfNeeded(meta, existingClientId);

  let dev = await requestDeviceAuthorization(meta, clientId);
  if (dev.status >= 400 && existingClientId) {
    clientId = await registerClientIfNeeded(meta);
    dev = await requestDeviceAuthorization(meta, clientId);
  }

  if (dev.status >= 400 || !dev.json) {
    throw new Error(`设备授权申请失败（HTTP ${dev.status}）`);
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

async function requestDeviceAuthorization(meta: OAuthMeta, clientId: string) {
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

export async function pollDeviceToken(flow: DeviceFlow): Promise<PollDeviceTokenResult> {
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
  } catch (err: any) {
    return { kind: "error", message: err?.message ?? String(err) };
  }

  if (r.status >= 200 && r.status < 300 && r.json?.access_token) {
    return { kind: "success", credentials: buildCredentials(flow.clientId, r.json) };
  }

  const err = r.json?.error;
  if (r.status < 200 || r.status >= 300) {
    debugNote(`token 轮询：HTTP ${r.status} error=${err ?? "unknown"}`);
  }
  if (err === "authorization_pending") return { kind: "pending", slowDown: false };
  if (err === "slow_down") return { kind: "pending", slowDown: true };
  if (err === "access_denied") return { kind: "denied", message: "用户拒绝了授权" };
  if (err === "expired_token") return { kind: "expired", message: "授权链接已过期，请重新登录" };
  if (err === "invalid_grant") return { kind: "error", message: "授权已失效，请重新登录" };

  return { kind: "error", message: `授权轮询失败（${err || r.status}）` };
}

function buildCredentials(clientId: string, t: any): Credentials {
  return {
    environment: "prod",
    issuer: ISSUER,
    mcpUrl: MCP_URL,
    clientId,
    accessToken: t.access_token,
    refreshToken: t.refresh_token,
    accessExpiresAt: Date.now() + (Number(t.expires_in) || 0) * 1000,
    scope: t.scope || SCOPES.join(" ")
  };
}

export async function refreshAccessToken(cred: Credentials): Promise<Credentials> {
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
      throw new Error("登录已失效，请重新登录讯飞录音笔");
    }
    throw new Error(`刷新 Token 失败（HTTP ${r.status}），请重试`);
  }

  return { ...cred, ...buildCredentials(cred.clientId, r.json) };
}

export class TokenManager {
  private cred: Credentials | null;
  private refreshing: Promise<Credentials> | null = null;
  private onChange: (cred: Credentials | null) => Promise<void>;

  constructor(initial: Credentials | null, onChange: (cred: Credentials | null) => Promise<void>) {
    this.cred = initial;
    this.onChange = onChange;
  }

  get credential(): Credentials | null {
    return this.cred;
  }

  setCredential(cred: Credentials | null) {
    this.cred = cred;
    this.refreshing = null;
  }

  async get(force = false): Promise<string> {
    if (!this.cred) {
      throw new Error("尚未授权，请先登录讯飞录音");
    }

    if (!force && this.cred.accessExpiresAt - Date.now() > 60_000) {
      return this.cred.accessToken;
    }

    if (!force && this.refreshing) {
      const c = await this.refreshing;
      return c.accessToken;
    }

    const p = refreshAccessToken(this.cred)
      .then((newCred) => {
        this.cred = newCred;
        this.refreshing = null;
        return this.onChange(newCred).then(() => newCred);
      })
      .catch((e) => {
        this.refreshing = null;
        throw e;
      });

    if (!force) {
      this.refreshing = p;
    }

    const c = await p;
    return c.accessToken;
  }
}

