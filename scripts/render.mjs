import { createServer } from 'vite'
import { createSSRApp } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { readFile, writeFile } from 'node:fs/promises'
import assert from 'node:assert/strict'
import data from '../src/report.json' with { type: 'json' }

const server = await createServer({
  server: { middlewareMode: true, hmr: false },
  appType: 'custom',
  optimizeDeps: { noDiscovery: true },
})
try {
  const { default: Report } = await server.ssrLoadModule('/src/Report.vue')
  const rendered = await renderToString(createSSRApp(Report))
  const template = await readFile('dist/index.html', 'utf8')
  assert(template.includes('<!--report-->'))
  for (const row of [...data.tasks, ...data.events, ...data.argumentsList]) {
    assert(data.references[row.source] && row.title && row.body, row.title)
    assert(rendered.includes(row.title), row.title)
  }
  for (const ref of Object.values(data.references))
    assert.equal(new URL(ref.url).protocol, 'https:')
  assert.equal(new Set(data.tasks.map((t) => t.id)).size, data.tasks.length)
  await writeFile(
    'dist/index.html',
    template.replace('<!--report-->', () => rendered),
  )
} finally {
  await server.close()
}

const { readdir } = await import('node:fs/promises')
const { gzipSync } = await import('node:zlib')
let initial = 0,
  total = 0
for (const file of await readdir('dist/assets')) {
  if (!file.endsWith('.js')) continue
  const bytes = gzipSync(await readFile('dist/assets/' + file)).length
  if (!file.startsWith('scene-')) initial += bytes
  total += bytes
}
console.log('JS gzip bytes, initial / with WebGL:', initial, total)
assert(initial < 50000 && total < 190000, 'Review JavaScript budget')
