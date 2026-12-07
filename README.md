# 讯飞录音同步

将讯飞录音笔 / 录音卡里的录音转写与总结同步到 Obsidian。

## 功能

- OAuth 设备授权登录讯飞录音笔账号
- 按创建日期归档到 `YYYY-MM-DD` 子目录
- 同步录音转写和 AI 总结到 Markdown 笔记
- 生成录音索引
- 支持关键字、时间范围、自动同步、删除云中已不存在的本地笔记

## 安装

### 手动安装

1. 从 GitHub Releases 下载 `main.js`、`manifest.json`、`styles.css`
2. 在 vault 中放到 `.obsidian/plugins/iflytek-recording-sync/`
3. 在 Obsidian 的社区插件中启用

### 使用 BRAT

1. 安装 Obsidian BRAT 插件
2. 添加本仓库的 GitHub Release
3. 启用插件并登录授权

## 开发

```bash
npm install
npm run check
npm run build
```

## 注意

不要把本地 `.obsidian/plugins/iflytek-recording-sync/data.json` 提交到仓库。它包含个人授权凭证。

