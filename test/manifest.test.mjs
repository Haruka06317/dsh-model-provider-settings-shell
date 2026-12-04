import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)))
const read = name => fs.readFile(path.join(root, name), 'utf8')
const pkg = JSON.parse(await read('package.json'))

test('manifest ships only the built runtime, never the source tree', async () => {
  assert.equal(pkg.type, 'module')
  assert.equal(pkg.dsh.bundle.patch, './cordis.patch.yml')
  assert.equal(pkg.dsh.client.platform, 'web')
  assert.equal(pkg.exports['./client'], './lib/client.js')
  assert.ok(pkg.files.includes('cordis.patch.yml'))
  for (const excluded of ['src', 'test', 'tests', 'scripts', 'docs']) assert.ok(!pkg.files.includes(excluded), `${excluded} must not ship`)
  assert.ok(pkg.engines.dsh)
  for (const entry of pkg.files.filter(name => !name.includes('*'))) await fs.stat(path.join(root, entry))
})

test('React is never a runtime dependency of the bundle', () => {
  const runtime = Object.keys(pkg.dependencies ?? {})
  assert.deepEqual(runtime.sort(), [
    '@radix-ui/react-switch', '@radix-ui/react-tabs', '@radix-ui/react-toast', '@radix-ui/react-tooltip',
  ])
  for (const name of runtime) assert.ok(!name.startsWith('react'), `${name} would ship a second React`)
  assert.equal(pkg.peerDependencies, undefined, 'the host already provides these packages')
})

test('patch, package and bundle share one identity without secrets', async () => {
  const patch = await read('cordis.patch.yml')
  assert.match(patch, /id: model-provider-settings-shell/)
  assert.match(patch, /name: dsh-model-provider-settings-shell/)
  assert.match(await read('lib/client.js'), /id: "dsh-model-provider-settings-shell"/)
  assert.doesNotMatch(patch, /sk-[A-Za-z0-9]{16,}|eyJ[A-Za-z0-9_-]{20,}/)
})

test('host is intentionally inert and declares no model route or credential path', async () => {
  const host = await read('lib/host.js')
  assert.match(host, /export function apply\(\) \{\}/)
  assert.doesNotMatch(host, /registerAdapter|registerConfigurableProviders|registerModelDiscovery|credentials|configEditor|fetch\s*\(/)
})
