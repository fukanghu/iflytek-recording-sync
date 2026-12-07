import { App, Modal, Setting } from "obsidian";
import { Credentials, PollDeviceTokenResult, DeviceFlow, pollDeviceToken, startDeviceFlow } from "./oauth";

export class AuthModal extends Modal {
  private flow: DeviceFlow | null = null;
  private timer: number | null = null;
  private done = false;
  private statusEl: HTMLElement | null = null;

  constructor(app: App, private existingClientId: string | undefined, private onSuccess: (cred: Credentials) => Promise<void>) {
    super(app);
  }

  async onOpen() {
    await this.start();
  }

  private async start() {
    const { contentEl } = this;
    contentEl.empty();
    this.done = false;
    contentEl.createEl("h2", { text: "登录讯飞录音" });
    this.statusEl = contentEl.createEl("p", { text: "正在获取授权链接…" });

    try {
      this.flow = await startDeviceFlow(this.existingClientId);
      const flow = this.flow;
      if (this.done || !this.statusEl || !flow) return;

      this.statusEl.setText("请打开链接登录讯飞账号并确认授权，完成后请保持本窗口打开：");
      contentEl.createEl("a", {
        text: flow.verificationUriComplete,
        href: flow.verificationUriComplete,
        cls: "iflytek-auth-link"
      });
      contentEl.createEl("p", { text: "用户码（点击复制）" });
      const codeEl = contentEl.createEl("div", {
        text: flow.userCode,
        cls: "iflytek-auth-code"
      });
      codeEl.addEventListener("click", () => {
        void navigator.clipboard.writeText(flow.userCode);
        this.statusEl?.setText("已复制用户码，请在浏览器中粘贴并授权");
      });

      new Setting(contentEl).addButton((btn) =>
        btn.setButtonText("在浏览器中打开").setCta().onClick(() => window.open(flow.verificationUriComplete, "_blank"))
      );
      new Setting(contentEl).addButton((btn) =>
        btn.setButtonText("取消").onClick(() => this.close())
      );

      this.schedulePoll();
    } catch (err: any) {
      const msg = err?.message ?? String(err);
      console.error("[iflytek] 授权启动失败", err);
      this.statusEl?.setText(`授权启动失败：${msg}`);
      new Setting(contentEl).addButton((btn) =>
        btn.setButtonText("重试").setCta().onClick(() => void this.start())
      );
      new Setting(contentEl).addButton((btn) =>
        btn.setButtonText("取消").onClick(() => this.close())
      );
    }
  }

  private schedulePoll() {
    if (this.done || !this.flow) return;
    const flow = this.flow;

    const tick = async () => {
      if (this.done) return;

      let result: PollDeviceTokenResult | null;
      try {
        result = await pollDeviceToken(flow);
      } catch {
        result = null;
      }

      if (this.done) return;
      if (result?.kind === "success") {
        this.done = true;
        this.statusEl?.setText("授权成功，正在保存…");
        await this.onSuccess(result.credentials);
        this.statusEl?.setText("授权成功！");
        console.log("[iflytek] 授权成功，已保存凭证", {
          hasAccessToken: !!result.credentials.accessToken,
          hasRefreshToken: !!result.credentials.refreshToken
        });
        this.timer = window.setTimeout(() => this.close(), 1200);
        return;
      }

      if (result?.kind === "pending") {
        const delay = (flow.interval + (result.slowDown ? 5 : 0)) * 1000;
        this.timer = window.setTimeout(tick, Math.max(1000, delay));
        return;
      }

      if (result && result.kind !== "error") {
        this.done = true;
        this.statusEl?.setText(`授权失败：${result.message}`);
        console.warn("[iflytek] 授权失败", result);
        return;
      }

      if (result?.kind === "error") {
        console.warn("[iflytek] 轮询出错（继续重试）", result.message);
      }

      this.timer = window.setTimeout(tick, Math.max(1000, flow.interval * 1000));
    };

    void tick();
  }

  onClose() {
    this.done = true;
    if (this.timer !== null) {
      window.clearTimeout(this.timer);
      this.timer = null;
    }
    this.flow = null;
    this.contentEl.empty();
  }
}

