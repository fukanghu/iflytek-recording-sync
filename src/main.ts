import { Notice, Plugin } from "obsidian";
import { LOGO_DATA_URI } from "./logo";
import { AuthModal } from "./authModal";
import { setDebugLog } from "./http";
import { Credentials, TokenManager } from "./oauth";
import { DEFAULT_SETTINGS, IflytekSyncSettings, PluginSettingsTab } from "./settings";
import { runSync } from "./sync";

interface PluginData {
  credentials?: Credentials;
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

  async onload() {
    const loaded = (await this.loadData()) as PluginData | null;
    this.data = loaded ?? {};
    this.settings = Object.assign({}, DEFAULT_SETTINGS, this.data.settings ?? {});

    this.tokenManager = new TokenManager(this.data.credentials ?? null, async (cred) => {
      this.data.credentials = cred ?? undefined;
      await this.saveData(this.data);
      this.refreshIndicator();
    });

    this.debugLines = [];
    setDebugLog((line) => this.writeDebugLine(line));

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
    const existingCred = this.tokenManager ? this.tokenManager.credential : null;
    const existingClientId = existingCred ? existingCred.clientId : undefined;

    new AuthModal(this.app, existingClientId, async (cred) => {
      this.tokenManager.setCredential(cred);
      this.data.credentials = cred;
      await this.saveData(this.data);
      this.refreshIndicator();
      window.setTimeout(() => void this.syncCommand(), 600);
    }).open();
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

