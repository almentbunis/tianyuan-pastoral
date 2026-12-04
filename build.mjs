/**
 * Rebuild `client.js` from `src/client/` into the DSH module-loader factory.
 *
 *   pnpm add -D esbuild
 *   node build.mjs
 *
 * The shipped client.js is already built; this is for development only.
 */

import { build } from 'esbuild'
import { writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = dirname(fileURLToPath(import.meta.url))
const result = await build({
  entryPoints: [join(root, 'src/client/index.jsx')],
  bundle: true,
  write: false,
  format: 'cjs',
  platform: 'browser',
  target: ['chrome120'],
  jsx: 'automatic',
  external: ['react', 'react/jsx-runtime'],
  loader: { '.css': 'text' },
  define: { 'process.env.NODE_ENV': '"production"' },
  legalComments: 'none',
  sourcemap: false,
  logLevel: 'warning',
})

const code = result.outputFiles[0].text
const banner = `window.__ModuleLoader__.load({
  id: 'dsh-plugin-atlas',
  factory(require) {
    const module = { exports: {} };
    const exports = module.exports;
`
const footer = `
    return module.exports;
  },
});
`
const output = `${banner}${code}${footer}`
writeFileSync(join(root, 'client.js'), output)
console.log(`built dsh-plugin-atlas -> client.js (${(output.length / 1024).toFixed(1)} KiB)`)
