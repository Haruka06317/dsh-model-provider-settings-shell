#!/usr/bin/env node
/**
 * Keep `locale/zh.json` and `locale/en.json` in step with the dictionaries that
 * live beside the components, so the shipped UI copy and the files DSH reads for
 * plugin cards cannot drift apart.
 *
 * The bundle needs the host's React (Radix uses forwardRef at import time), so
 * this reuses `test/harness.mjs` rather than stubbing a module table by hand.
 */
import { readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { loadBundle } from '../test/harness.mjs'

const root = dirname(dirname(fileURLToPath(import.meta.url)))
const { dictionaries } = loadBundle()

for (const locale of ['zh', 'en']) {
  const path = join(root, 'locale', `${locale}.json`)
  const current = JSON.parse(readFileSync(path, 'utf8'))
  const next = { ...current, ui: dictionaries[locale] }
  writeFileSync(path, `${JSON.stringify(next, null, 2)}\n`)
}

const zh = Object.keys(dictionaries.zh).length
const en = Object.keys(dictionaries.en).length
if (zh !== en) {
  console.error(`locale key mismatch: zh=${zh} en=${en}`)
  process.exit(1)
}
console.log(`locale keys: ${zh} in each language`)
