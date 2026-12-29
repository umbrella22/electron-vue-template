# Electron-vue-template

![GitHub Repo stars](https://img.shields.io/github/stars/umbrella22/electron-vue-template)
[![vue](https://img.shields.io/badge/vue-3.5-brightgreen.svg)](https://github.com/vuejs/vue-next)
[![rspack](https://img.shields.io/badge/rspack-2-brightgreen.svg)](https://rspack.dev/index)
[![electron](https://img.shields.io/badge/electron-45.8.2-brightgreen.svg)](https://github.com/electron/electron)
[![license](https://img.shields.io/github/license/mashape/apistatus.svg)](https://github.com/umbrella22/electron-vue-template/blob/master/LICENSE)

使用 **Node.js 24 及以上版本**和 **npm**。[Ikaros 4](https://github.com/umbrella22/ikaros) 通过 Rspack 构建主进程、两个 preload 脚本和 Vue 渲染进程。构建配置见 `ikaros.config.mjs`，安装包配置见 `build.json`。

### 开发与打包

```bash
npm ci
npm run dev             # 启动 Electron，渲染服务默认使用 9080 端口
npm run dev:sit         # 使用 SIT 环境
npm run dev:web         # 只启动 Web 开发服务
npm run build:desktop   # 编译桌面应用，跳过安装包制作
npm run build           # 生成当前平台安装包
npm run build:dir       # 生成免安装目录
npm run build:web       # 单独构建 Web 版
npm run pack:resources  # 桌面构建完成后生成增量更新包
```

使用 `npm run dev -- --mode test` 或 `npm run build:desktop -- --mode test` 加载自定义环境文件 `env/.env.test`。已有项目迁移时，请将 `env/.sit.env` 改名为 `env/.env.sit`。

### 调试与诊断

启动 `npm run dev` 后，在编辑器中选择附加到 Node.js 进程，连接 `127.0.0.1:5858` 即可调试主进程。需要更换调试端口时，在 `ikaros.config.mjs` 中设置 `electron.build.inspectPort`。

运行 `npm exec -- ikaros inspect --platform desktopClient --redact` 可查看各构建目标和诊断摘要。

---

# [更新日志](/CHANGELOG.md)
