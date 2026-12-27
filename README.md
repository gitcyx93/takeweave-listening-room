# Takeweave Listening Room

简体中文 · [English](README.en.md) · [日本語](README.ja.md)

Takeweave 试听室的独立网页工程。保留原试听页、交互、国际化与全部 15 段示例音频；不包含旧博客、哲学谱系、机器人、笔记或个人站首页。

## 包含什么

- 5 组录音，每组有处理前、处理后、参考录音，共 15 个 M4A 文件。
- 试听切换、波形、进度控制与盲听比较。
- 上传自己的录音或在浏览器录音，在本机分析和试听。
- 中文、英文和日文界面；首次访问跟随浏览器支持的语言，也可以手动切换。

**这只是试听与录音分析的前端，不包含 Takeweave 修复模型、Mac 应用或推理服务。** 上传分析不会替用户执行模型修复。录音功能需要浏览器授权，并使用 localhost 或 HTTPS；本次迁移没有访问用户麦克风或上传其录音。

## 本地运行

需要 Node.js 22+ 和 npm。

```sh
npm ci
npm run dev
# 打开 http://localhost:4321/
```

```sh
npm run build
npm run preview
```

构建结果在 `dist/`，可放在任意支持静态文件的托管服务。本仓库尚未配置或执行线上部署。正式部署时可设置 `PUBLIC_SITE_URL` 为实际站点的完整 origin，以生成 canonical URL；未设置时不硬编码旧网站或不存在的地址。

## 文件

| 路径 | 内容 |
|---|---|
| `src/pages/index.astro` | 独立根页面与原试听室样式 |
| `src/components/takeweave/ListeningRoom.tsx` | 播放器、盲听、上传与录音分析 |
| `src/components/takeweave/i18n.ts` | 原有多语言内容与语言选择 |
| `public/audio/takeweave/` | 全部 15 段示例音频，未经重新编码或压缩 |

音频路径仍为 `/audio/takeweave/...`，不是下载一个 HTML 就可独立播放；请完整克隆或下载工程。构建后的 `dist/` 也应完整保留。个人录音、浏览器录音权限与登录状态不在 Git 中保存。

## 来源与迁移边界

2026-11-02 按用户要求从旧博客中独立保留试听室。当前文件取自已迁入个人站的版本：

- 源仓库：[`gitcyx93/yuxiangchen.dev`](https://github.com/gitcyx93/yuxiangchen.dev/tree/14b3c89247bd2ea5e5506f24189c1271201b3ec4) 的 `src/pages/takeweave.astro`、`src/components/takeweave/`、`public/audio/takeweave/`。
- 与旧博客试听室相比，源组件仅页脚站名不同，国际化文件和 15 段音频内容相同。
- 本次只把页面改为根路由、页脚改为 Takeweave，并让 canonical 使用可选的部署地址；未改试听内容、文案、模型承诺或设计。
- 没有新增许可证；既有代码和音频的权利保持原状。

旧博客的其他项目按用户决定不再迁移。此仓库是后续试听室开发入口，不依赖旧博客继续存在。
