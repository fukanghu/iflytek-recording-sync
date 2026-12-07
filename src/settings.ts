import { App, PluginSettingTab, Setting } from "obsidian";
import type { IflytekSyncPlugin } from "./main";

export interface IflytekSyncSettings {
  syncFolder: string;
  indexName: string;
  maxChars: number;
  includeTranscript: boolean;
  includeSummary: boolean;
  keyword: string;
  limitDays: number;
  deleteRemoved: boolean;
  autoSyncMinutes: number;
  organizeByDate: boolean;
}

export const DEFAULT_SETTINGS: IflytekSyncSettings = {
  syncFolder: "iFlytek 录音",
  indexName: "录音索引",
  maxChars: 8000,
  includeTranscript: true,
  includeSummary: true,
  keyword: "",
  limitDays: 0,
  deleteRemoved: false,
  autoSyncMinutes: 0,
  organizeByDate: true
};

export class PluginSettingsTab extends PluginSettingTab {
  plugin: IflytekSyncPlugin;

  constructor(app: App, plugin: IflytekSyncPlugin) {
    super(app, plugin);
    this.plugin = plugin;
  }

  display() {
    const { containerEl } = this;
    containerEl.empty();

    new Setting(containerEl).setName("同步文件夹").setDesc("录音笔记将保存到此文件夹（相对于库根目录）").addText((text) =>
      text
        .setPlaceholder("iFlytek 录音")
        .setValue(this.plugin.settings.syncFolder)
        .onChange(async (value) => {
          this.plugin.settings.syncFolder = value.trim() || "iFlytek 录音";
          await this.plugin.saveSettings();
        })
    );

    new Setting(containerEl).setName("索引笔记名").setDesc("会在同步文件夹内生成一份录音索引").addText((text) =>
      text
        .setPlaceholder("录音索引")
        .setValue(this.plugin.settings.indexName)
        .onChange(async (value) => {
          this.plugin.settings.indexName = value.trim() || "录音索引";
          await this.plugin.saveSettings();
        })
    );

    new Setting(containerEl).setName("转写 / 总结").setDesc("每条录音笔记里写入哪些内容").addToggle((toggle) =>
      toggle.setValue(this.plugin.settings.includeTranscript).onChange(async (value) => {
        this.plugin.settings.includeTranscript = value;
        await this.plugin.saveSettings();
      })
    ).addToggle((toggle) =>
      toggle.setValue(this.plugin.settings.includeSummary).onChange(async (value) => {
        this.plugin.settings.includeSummary = value;
        await this.plugin.saveSettings();
      })
    );

    new Setting(containerEl).setName("单段字符上限").setDesc("拉取转写 / 总结时每段的最大字符数（1000–12000）").addText((text) =>
      text.setValue(String(this.plugin.settings.maxChars)).onChange(async (value) => {
        const n = parseInt(value, 10);
        this.plugin.settings.maxChars = Number.isFinite(n) ? Math.min(12000, Math.max(1000, n)) : 8000;
        await this.plugin.saveSettings();
      })
    );

    new Setting(containerEl).setName("文件名关键字").setDesc("仅同步文件名包含该关键字的录音（留空同步全部）").addText((text) =>
      text.setPlaceholder("例如：会议").setValue(this.plugin.settings.keyword).onChange(async (value) => {
        this.plugin.settings.keyword = value.trim();
        await this.plugin.saveSettings();
      })
    );

    new Setting(containerEl).setName("时间范围（天）").setDesc("仅同步最近 N 天创建的录音（0 表示全部）").addText((text) =>
      text.setValue(String(this.plugin.settings.limitDays)).onChange(async (value) => {
        const n = parseInt(value, 10);
        this.plugin.settings.limitDays = Number.isFinite(n) && n > 0 ? n : 0;
        await this.plugin.saveSettings();
      })
    );

    new Setting(containerEl).setName("删除已移除的笔记").setDesc("云端已不存在的录音，其笔记是否删除（默认关闭，安全起见）").addToggle((toggle) =>
      toggle.setValue(this.plugin.settings.deleteRemoved).onChange(async (value) => {
        this.plugin.settings.deleteRemoved = value;
        await this.plugin.saveSettings();
      })
    );

    new Setting(containerEl).setName("自动同步（分钟）").setDesc("每隔多少分钟自动同步一次（0 表示关闭）").addText((text) =>
      text.setValue(String(this.plugin.settings.autoSyncMinutes)).onChange(async (value) => {
        const n = parseInt(value, 10);
        this.plugin.settings.autoSyncMinutes = Number.isFinite(n) && n > 0 ? n : 0;
        await this.plugin.saveSettings();
        this.plugin.setupAutoSync();
      })
    );

    new Setting(containerEl).setName("按日期分文件夹").setDesc("开启后，录音笔记会按创建日期归入 YYYY-MM-DD 子文件夹，否则平铺在同步文件夹").addToggle((toggle) =>
      toggle.setValue(this.plugin.settings.organizeByDate).onChange(async (value) => {
        this.plugin.settings.organizeByDate = value;
        await this.plugin.saveSettings();
      })
    );
  }
}

