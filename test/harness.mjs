/**
 * Load the built Client bundle the way DSH does, then hand the component to a
 * real React renderer (react-dom/server). No DOM, no browser, no network: the
 * bundle's only external is React, which this harness supplies from node_modules.
 */
import { readFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import vm from 'node:vm'
import { renderToStaticMarkup } from 'react-dom/server'
import React from 'react'

const root = dirname(dirname(fileURLToPath(import.meta.url)))
const bundle = readFileSync(join(root, 'lib', 'client.js'), 'utf8')
const require = createRequire(join(root, 'package.json'))

export const NS = 'dsh-model-provider-settings-shell'

/** Evaluated bundle descriptor + captured locale dictionaries and slot registrations. */
export function loadBundle(options = {}) {
  let descriptor
  const sandbox = {
    window: { __ModuleLoader__: { load(value) { descriptor = value } } },
    setTimeout, clearTimeout, console,
  }
  vm.runInNewContext(bundle, sandbox, { filename: 'lib/client.js', timeout: 5000 })
  if (!descriptor) throw new Error('bundle never called window.__ModuleLoader__.load')

  let dictionaries
  const registrations = []
  const disposed = []
  const ctx = {
    effect(callback) { return callback() },
    locale: {
      register(ns, value) { if (ns !== NS) throw new Error(`unexpected namespace ${ns}`); dictionaries = value },
      bind: () => (key, values = {}) => {
        const table = dictionaries[options.locale ?? 'zh']
        if (!(key in table)) throw new Error(`missing ${key}`)
        return table[key].replace(/\{(\w+)\}/g, (whole, name) => (name in values ? String(values[name]) : whole))
      },
    },
    slots: {
      inject(name, callback) {
        if (name === 'settings.section.icon' && options.iconThrows) throw new Error('icon unavailable')
        return callback()
      },
      register(spec, component) { registrations.push({ spec, component }); return () => disposed.push(spec.name) },
    },
  }

  // React (and its JSX runtime) are the bundle's only externals; DSH's frozen
  // module table supplies both, so this harness hands over the host copies.
  const foreignRequire = spec => {
    if (spec === 'react') return React
    if (spec === 'react/jsx-runtime') return require('react/jsx-runtime')
    if (spec === 'react-dom') return require('react-dom')
    if (spec === 'react-dom/client') return require('react-dom/client')
    throw new Error(`bundle required an unexpected external: ${spec}`)
  }
  const plugin = descriptor.factory(foreignRequire)
  plugin.apply(ctx)

  const section = registrations.find(item => item.spec.name === 'settings.section')
  if (!section) throw new Error('settings.section was not registered')

  const props = { ...section.spec.inject(), ...options.props }
  const html = () => renderToStaticMarkup(React.createElement(section.component, props))

  return { descriptor, dictionaries, registrations, disposed, plugin, section, props, html }
}
