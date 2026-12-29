# electron-vue-template

![GitHub Repo stars](https://img.shields.io/github/stars/umbrella22/electron-vue-template)
[![vue](https://img.shields.io/badge/vue-3.5-brightgreen.svg)](https://github.com/vuejs/vue-next)
[![rspack](https://img.shields.io/badge/rspack-2-brightgreen.svg)](https://rspack.dev/index)
[![electron](https://img.shields.io/badge/electron-45.8.2-brightgreen.svg)](https://github.com/electron/electron)
[![license](https://img.shields.io/github/license/mashape/apistatus.svg)](https://github.com/umbrella22/electron-vue-template/blob/master/LICENSE)

# Installation

You can choose to clone the project or fork repository, or download the zip file directly. It is recommended to clone the repository so that you can receive the latest patches.

Use **Node.js 24 or later** and **npm**. [Ikaros 4](https://github.com/umbrella22/ikaros) runs the Electron main process, both preload scripts and the Vue renderer with Rspack. Edit `ikaros.config.mjs` for build settings and `build.json` for electron-builder packaging.

[Document (Chinese only)](https://umbrella22.github.io/electron-vue-template-doc/)

[For Chinese Developers](/README_ZH.md)

# Build Setup

```bash
# Clone this repository
$ git clone https://github.com/umbrella22/electron-vue-template.git
# Go into the repository
$ cd electron-vue-template
# install dependencies
$ npm ci

# Start Electron with renderer hot reload on port 9080 by default
$ npm run dev

# Build an installer for the current platform
$ npm run build

# Build only the web renderer
$ npm run build:web
```

Use `npm run dev:sit` for the SIT environment (`env/.env.sit`). Use `npm run dev:web` for the browser or `npm run build:desktop` to compile the desktop application without packaging.

To debug the main process, run `npm run dev` and attach a Node.js debugger to `127.0.0.1:5858`. To change the inspector port, set `electron.build.inspectPort` in `ikaros.config.mjs`.

Run `npm exec -- ikaros inspect --platform desktopClient --redact` to review build targets and diagnostics.

---

# Function list

- [x] Auto update
- [x] Incremental update
- [x] Loading animation before startup
- [x] i18n

# Built-in

- [vue-router](https://next.router.vuejs.org/index.html)
- [pinia](https://pinia.esm.dev/)
- [electron](http://www.electronjs.org/docs)
- [typescript](https://www.typescriptlang.org/)
- [rspack](https://rspack.dev/index)
- [unocss](https://unocss.org/)

# Note

- [gitee](https://gitee.com/Zh-Sky/electron-vue-template) is only for domestic users to pull code，from github to synchronize，please visit github for PR
- **Welcome to Issues and PR**
