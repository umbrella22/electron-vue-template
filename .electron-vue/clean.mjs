import { readdir, rm } from 'node:fs/promises'
import { join } from 'node:path'

const root = join(import.meta.dirname, '..')

async function clean(directory, keep) {
  const dir = join(root, directory)
  let entries
  try {
    entries = await readdir(dir)
  } catch (error) {
    if (error.code === 'ENOENT') return
    throw error
  }
  for (const entry of entries) {
    if (entry === keep || entry.startsWith('.')) continue
    await rm(join(dir, entry), { recursive: true, force: true })
  }
}

await clean('dist/electron/main')
await clean('dist/electron/renderer')
await clean('dist/web')
await clean('build', 'icons')
