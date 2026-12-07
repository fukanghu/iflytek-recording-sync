import { App, Modal, Setting } from "obsidian";
import { DeviceFlow } from "./oauth";

export class AuthModal extends Modal {
  constructor(
    app: App,
    private flow: DeviceFlow,
    private statusText: string,
    private onCancel: (() => void) | null = null
  ) {
    super(app);
  }

  onOpen() {
    const { contentEl } = this;
    contentEl.empty();
    contentEl.createEl("h2", { text: "登录讯飞录音" });
    contentEl.createEl("p", { text: this.statusText });

    contentEl.createEl("a", {
      text: this.flow.verificationUriComplete,
      href: this.flow.verificationUriComplete,
      cls: "iflytek-auth-link"
    });
    contentEl.createEl("p", { text: "用户码（点击复制）" });
    const codeEl = contentEl.createEl("div", {
      text: this.flow.userCode,
      cls: "iflytek-auth-code"
    });
    codeEl.addEventListener("click", () => {
      void navigator.clipboard.writeText(this.flow.userCode);
    });

    new Setting(contentEl).addButton((btn) =>
      btn.setButtonText("在浏览器中打开").setCta().onClick(() => window.open(this.flow.verificationUriComplete, "_blank"))
    );
    new Setting(contentEl).addButton((btn) =>
      btn.setButtonText("取消").onClick(() => this.close())
    );
  }

  onClose() {
    this.contentEl.empty();
    this.onCancel?.();
  }
}