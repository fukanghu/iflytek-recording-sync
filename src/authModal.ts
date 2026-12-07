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
    const steps = contentEl.createEl("ol");
    steps.createEl("li", { text: "点下面的【复制链接】" });
    steps.createEl("li", { text: "粘贴到你平时用的浏览器（Safari/Chrome）打开" });
    steps.createEl("li", { text: "登录讯飞账号并确认授权" });
    steps.createEl("li", { text: "回到 Obsidian 等待自动完成（保持打开）" });

    contentEl.createEl("a", {
      text: this.flow.verificationUriComplete,
      href: this.flow.verificationUriComplete,
      cls: "iflytek-auth-link"
    });

    // 完整链接以纯文本显示，方便可靠地复制到浏览器
    const urlEl = contentEl.createEl("div", {
      text: this.flow.verificationUriComplete,
      cls: "iflytek-auth-url"
    });
    urlEl.style.userSelect = "all";
    urlEl.style.wordBreak = "break-all";
    urlEl.style.fontSize = "0.85em";
    urlEl.style.opacity = "0.85";

    contentEl.createEl("p", { text: "用户码（点击复制）" });
    const codeEl = contentEl.createEl("div", {
      text: this.flow.userCode,
      cls: "iflytek-auth-code"
    });
    codeEl.addEventListener("click", () => {
      void navigator.clipboard.writeText(this.flow.userCode);
    });

    new Setting(contentEl).addButton((btn) =>
      btn.setButtonText("复制链接").setCta().onClick(() => {
        void navigator.clipboard.writeText(this.flow.verificationUriComplete);
      })
    ).addButton((btn) =>
      btn.setButtonText("在浏览器中打开").onClick(() => window.open(this.flow.verificationUriComplete, "_blank"))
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