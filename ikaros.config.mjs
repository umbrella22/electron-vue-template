import { join } from 'node:path'
import { defineConfig } from '@ikaros-cli/ikaros'
import { vue } from '@ikaros-cli/plugin-vue'
import { rspack } from '@rspack/core'
import { detect } from 'detect-port'
import { UnoCSSRspackNativePlugin } from 'rspack-unocss-plugin'
import config from './config/index.ts'

const publicDir = join(import.meta.dirname, 'src/renderer/public')

export default defineConfig(async ({ command, env }) => {
  const plugins = [
    new UnoCSSRspackNativePlugin({ include: [/\.unocss-entry$/] }),
    command === 'build' &&
      new rspack.CopyRspackPlugin({
        patterns: [
          { from: publicDir, to: 'public', globOptions: { ignore: ['.*'] } },
        ],
      }),
  ]
  const port = config.dev.port || 9080
  const shared = {
    dev: {
      host: '127.0.0.1',
      port: command === 'server' ? await detect(port) : port,
      static: { directory: publicDir, publicPath: '/public/' },
    },
    source: { tsconfig: 'tsconfig.json' },
    pages: {
      index: { html: './src/index.html', entry: './src/renderer/main.ts' },
    },
    plugins: [vue()],
  }

  if (env.PLATFORM === 'web') {
    return {
      ...shared,
      output: { dir: 'dist/web' },
      bundle: { rspack: { plugins } },
    }
  }

  return {
    ...shared,
    electron: {
      preload: {
        entries: {
          'main-preload': 'src/preload/index.ts',
          'loader-preload': 'src/preload/loader-preload.ts',
        },
        output: 'dist/electron/main',
      },
      renderer: { plugins },
    },
  }
})
