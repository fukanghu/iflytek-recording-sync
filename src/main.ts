import { Notice, Plugin } from "obsidian";
import { LOGO_DATA_URI } from "./logo";
import { AuthModal } from "./authModal";
import { setDebugLog } from "./http";
import { Credentials, DeviceFlow, PollDeviceTokenResult, TokenManager, pollDeviceToken, startDeviceFlow } from "./oauth";
import { DEFAULT_SETTINGS, IflytekSyncSettings, PluginSettingsTab } from "./settings";
import { runSync } from "./sync";

// 旧版 pendingAuth 可能绑定的是调试脚本注册的 client（如 debug-flow），升级后直接丢弃。
const PENDING_AUTH_VERSION = 2;
// 轮询间隔上额外留 1 秒余量，避免卡在服务端限流的边界上。
const POLL_MARGIN_MS = 1000;

interface PendingAuth {
  v?: number;
  deviceCode: string;
  clientId: string;
  tokenEndpoint: string;
  interval: number;
  expiresAt: number;
  userCode: string;
  verificationUriComplete: string;
}

interface PluginData {
  credentials?: Credentials;
  clientId?: string;
  pendingAuth?: PendingAuth;
  settings?: Partial<IflytekSyncSettings>;
  synced?: Record<string, any>;
}

export class IflytekSyncPlugin extends Plugin {
  data: PluginData = {};
  settings: IflytekSyncSettings = { ...DEFAULT_SETTINGS };
  tokenManager!: TokenManager;

  private statusBarEl: HTMLElement | null = null;
  private autoSyncTimer: number | null = null;
  private pendingRetryTimer: number | null = null;
  private pendingRetryCount = 0;
  private syncing = false;
  private debugLines: string[] = [];
  private activeFlow: DeviceFlow | null = null;
  private flowExpiresAt = 0;
  private authPollTimer: number | null = null;
  private authInProgress = false;
  private authModal: AuthModal | null = null;

  async onload() {
    const loaded = (await this.loadData()) as PluginData | null;
    this.data = loaded ?? {};
    this.settings = Object.assign({}, DEFAULT_SETTINGS, this.data.settings ?? {});

    this.tokenManager = new TokenManager(this.data.credentials ?? null, async (cred) => {
      this.data.credentials = cred ?? undefined;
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
    this.writeDebugLine("--- 插件加载 ---");

    const ribbonEl = this.addRibbonIcon("mic", "同步讯飞录音", () => void this.syncCommand());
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
      name: "同步录音",
      callback: () => void this.syncCommand()
    });
    this.addCommand({
      id: "login",
      name: "登录讯飞录音",
      callback: () => this.openAuth()
    });
    this.addCommand({
      id: "logout",
      name: "清除授权",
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
      const id = window.setInterval(() => void this.syncCommand(), this.settings.autoSyncMinutes * 60000);
      this.autoSyncTimer = id;
      this.registerInterval(id);
    }
  }

  openAuth() {
    // 复用仍在有效期内、且带有可显示链接的 flow；否则重新发起（避免显示空码）
    if (this.activeFlow && this.flowExpiresAt > Date.now() && this.activeFlow.verificationUriComplete) {
      this.showAuthModal(this.activeFlow, "已为你保留之前的授权链接，请继续用它（保持应用打开，授权会自动完成）。");
      return;
    }

    if (this.authInProgress) return;

    // 登录时总是让插件重新注册自己的客户端，不复用历史遗留（如调试脚本生成的）client_id
    void this.startAuthFlow();
  }

  private async startAuthFlow(existingClientId?: string) {
    this.authInProgress = true;
    try {
      const flow = await startDeviceFlow(existingClientId);
      this.activeFlow = flow;
      this.flowExpiresAt = Date.now() + (flow.expiresIn || 600) * 1000;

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
      this.writeDebugLine(`开始授权 user_code=${flow.userCode} uri=${flow.verificationUriComplete}`);

      this.showAuthModal(flow, "请复制链接到浏览器登录并确认授权，完成后保持 Obsidian 打开即可自动完成。");
      this.startAuthPolling(flow);
    } catch (err: any) {
      this.authInProgress = false;
      new Notice(`授权启动失败：${err?.message ?? String(err)}`, 10000);
      console.error("[iflytek] 授权启动失败", err);
    }
  }

  private showAuthModal(flow: DeviceFlow, statusText: string) {
    this.authModal?.close();
    this.authModal = new AuthModal(this.app, flow, statusText, () => {
      // 取消只关闭弹窗，后台轮询继续（flow 10 分钟内仍有效）
    });
    this.authModal.open();
  }

  private startAuthPolling(flow: DeviceFlow) {
    const schedule = (delayMs: number) => {
      this.authPollTimer = window.setTimeout(tick, Math.max(1000, delayMs));
    };

    const tick = async () => {
      if (!this.activeFlow || this.activeFlow.deviceCode !== flow.deviceCode) return;

      let result: PollDeviceTokenResult;
      try {
        result = await pollDeviceToken(flow);
      } catch (err: any) {
        result = { kind: "error", message: err?.message ?? String(err) };
      }

      if (!this.activeFlow || this.activeFlow.deviceCode !== flow.deviceCode) return;

      if (result.kind === "success") {
        await this.finishAuth(flow, result.credentials);
        return;
      }
      if (result.kind === "denied" || result.kind === "expired") {
        await this.finishAuth(flow, null, result.message);
        return;
      }
      if (result.kind === "error") {
        console.warn("[iflytek] 轮询出错（继续）", result.message);
      }

      // RFC 8628：收到 slow_down 后要把间隔永久加 5 秒（而不是只加一次），
      // 否则会一直踩在服务端限流上，永远领不到 token。
      if (result.kind === "pending" && result.slowDown) {
        flow.interval = (flow.interval || 5) + 5;
        if (this.data.pendingAuth && this.data.pendingAuth.deviceCode === flow.deviceCode) {
          this.data.pendingAuth.interval = flow.interval;
          void this.saveData(this.data);
        }
        this.writeDebugLine(`服务端要求放慢轮询，间隔调整为 ${flow.interval}s`);
      }

      schedule((flow.interval || 5) * 1000 + POLL_MARGIN_MS);
    };

    // 第一次轮询也要等满 interval，避免刚申请就立刻请求触发 slow_down
    schedule((flow.interval || 5) * 1000 + POLL_MARGIN_MS);
  }

  private async finishAuth(flow: DeviceFlow, cred: Credentials | null, errorMsg?: string) {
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
      this.data.pendingAuth = undefined;
      await this.saveData(this.data);
      this.refreshIndicator();
      new Notice("讯飞授权成功", 5000);
      console.log("[iflytek] 授权成功，已保存凭证");
      window.setTimeout(() => void this.syncCommand(), 600);
    } else {
      this.data.pendingAuth = undefined;
      await this.saveData(this.data);
      this.refreshIndicator();
      new Notice(`授权失败：${errorMsg ?? "未知错误"}`, 10000);
    }
  }

  private async resumePendingAuth() {
    const p = this.data.pendingAuth;
    if (!p) return;

    // 丢弃旧格式的待授权记录（可能是调试 client 留下的、且已被服务端限流的流程）
    if (p.v !== PENDING_AUTH_VERSION) {
      this.data.pendingAuth = undefined;
      this.data.clientId = undefined;
      await this.saveData(this.data);
      this.writeDebugLine("丢弃旧版待授权记录，请重新登录");
      return;
    }

    if (p.expiresAt <= Date.now()) {
      this.data.pendingAuth = undefined;
      await this.saveData(this.data);
      return;
    }
    const flow: DeviceFlow = {
      verificationUri: p.verificationUriComplete,
      verificationUriComplete: p.verificationUriComplete,
      userCode: p.userCode,
      expiresIn: Math.floor((p.expiresAt - Date.now()) / 1000),
      interval: p.interval || 5,
      clientId: p.clientId,
      deviceCode: p.deviceCode,
      tokenEndpoint: p.tokenEndpoint
    };
    this.activeFlow = flow;
    this.flowExpiresAt = p.expiresAt;
    this.writeDebugLine(`恢复未完成的授权 user_code=${p.userCode}`);
    new Notice(`正在等待讯飞授权完成（用户码 ${p.userCode || "?"}）…`, 6000);
    this.startAuthPolling(flow);
  }

  async logout() {
    this.tokenManager.setCredential(null);
    this.data.credentials = undefined;
    await this.saveData(this.data);
    this.refreshIndicator();
    new Notice("已清除本地授权");
  }

  async syncCommand() {
    if (this.syncing) {
      new Notice("正在同步中，请稍候");
      return;
    }

    if (!this.tokenManager.credential) {
      new Notice("尚未授权，请先登录讯飞录音");
      this.openAuth();
      return;
    }

    this.syncing = true;
    this.setStatus("同步中…");

    try {
      const res = await runSync(this, (done, total) => this.setStatus(`同步中 ${done}/${total}…`));

      if (res.total === 0 && res.errors.length) {
        const firstError = res.errors[0] || "";
        new Notice(`同步失败：${firstError}`, 10000);
        if (firstError.includes("重新登录讯飞录音笔") || firstError.includes("登录已失效")) {
          this.openAuth();
        }
      } else {
        const parts: string[] = [];
        if (res.created) parts.push(`新增 ${res.created}`);
        if (res.updated) parts.push(`更新 ${res.updated}`);
        if (res.unchanged) parts.push(`未变 ${res.unchanged}`);
        if (res.removed) parts.push(`删除 ${res.removed}`);
        if (res.failed) parts.push(`失败 ${res.failed}`);
        new Notice(`同步完成：${parts.join("，") || "暂无变化"}`);
      }

      if (res.pending > 0) {
        new Notice(`有 ${res.pending} 条录音正在转写中，将自动重试`, 5000);
        this.schedulePendingRetry();
      } else {
        this.pendingRetryCount = 0;
      }

      if (res.errors.length) {
        console.warn("讯飞录音同步错误", res.errors);
        const authFailure = res.errors.some(
          (err) => err.includes("重新登录讯飞录音笔") || err.includes("登录已失效")
        );
        if (authFailure) this.openAuth();
        if (res.failed) {
          new Notice(`有 ${res.failed} 条录音失败，详情见控制台`, 8000);
        }
      }
    } catch (err: any) {
      new Notice(`同步失败：${err?.message ?? String(err)}`, 10000);
    } finally {
      this.syncing = false;
      this.refreshIndicator();
    }
  }

  private schedulePendingRetry() {
    if (this.pendingRetryTimer !== null) return;
    if (this.pendingRetryCount >= 5) return;
    this.pendingRetryCount++;
    this.pendingRetryTimer = window.setTimeout(() => {
      this.pendingRetryTimer = null;
      void this.syncCommand();
    }, 30000);
  }

  private refreshIndicator() {
    if (!this.statusBarEl) return;
    this.statusBarEl.setText(this.tokenManager?.credential ? "讯飞：已连接" : "讯飞：未登录");
  }

  private setStatus(text: string) {
    if (this.statusBarEl) this.statusBarEl.setText(text);
  }

  private writeDebugLine(line: string) {
    this.debugLines.push(`[${new Date().toISOString()}] ${line}`);
    if (this.debugLines.length > 500) this.debugLines = this.debugLines.slice(-500);
    void this.flushDebug();
  }

  private async flushDebug() {
    try {
      const path = `${this.manifest.dir}/auth-debug.log`;
      await this.app.vault.adapter.write(path, this.debugLines.join("\n") + "\n");
    } catch {
      // ignore write failures
    }
  }
}

export default IflytekSyncPlugin;

