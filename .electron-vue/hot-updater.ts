/**
 * power by biuuu
 */

import { createHmac } from 'node:crypto'
import { access, mkdir, rm, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import AdmZip from 'adm-zip'
import packageFile from '../package.json'
import buildConfig from '../build.json'
import config from '../config'

async function packResources() {
  if (buildConfig.asar) {
    throw new Error('Set asar to false in build.json before packing resources.')
  }
  const { hotPublishConfigName } = config.build
  if (!hotPublishConfigName) {
    throw new Error('Set hotPublishConfigName in config/index.ts.')
  }

  await access(packageFile.main)
  const { name, version, description, main, author, dependencies } = packageFile
  const manifest = {
    name,
    productName: buildConfig.productName,
    version,
    description,
    main,
    author,
    dependencies,
  }

  const zip = new AdmZip()
  zip.addLocalFolder('dist/electron', 'dist/electron')
  zip.addFile('package.json', Buffer.from(JSON.stringify(manifest)))
  const buffer = zip.toBuffer()
  const hash = createHmac('sha256', 'Sky').update(buffer).digest('hex')
  const filename = `${hash.slice(7, 12)}.zip`

  const output = join('build', 'update')
  await rm(output, { recursive: true, force: true })
  await mkdir(output, { recursive: true })
  await writeFile(join(output, filename), buffer)
  await writeFile(
    join(output, `${hotPublishConfigName}.json`),
    JSON.stringify({ version, name: filename, hash }),
  )
  console.log(`Packed resources in ${output}`)
}

packResources().catch((error) => {
  console.error(error)
  process.exitCode = 1
})
