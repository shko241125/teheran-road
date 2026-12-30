import { readFileSync, writeFileSync, copyFileSync, existsSync } from 'node:fs'
import { resolve, relative, sep } from 'node:path'
import { build } from 'esbuild'
import { createHash } from 'node:crypto'
import { fileURLToPath } from 'node:url'
import assert from 'node:assert/strict'

const manifest = fileURLToPath(new URL('./previous-release.json', import.meta.url))
const digest = (f) => createHash('sha256').update(readFileSync(f)).digest('hex')
const stage =
  /^stages\/(?:(?:engine|device|actors)-[a-f0-9]{12}|(?:crew-kit|grove-scene|puppy|yellow-coat|field-unit|chunk)-[A-Z0-9]{8})\.js$/

// A session can still be awaiting its on-foot module when Pages changes.
// Pin exactly one published generation and no intermediate local builds.
export function previousRelease() {
  if (!existsSync(manifest)) return {}
  const { files } = JSON.parse(readFileSync(manifest))
  for (const [name, hash] of Object.entries(files)) {
    assert.ok(stage.test(name))
    assert.equal(digest(resolve('play', name)), hash, name)
  }
  return files
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const from = process.argv[2] || 'play'
  const root = resolve(from)
  const entry = resolve(root, 'game.js')
  const version = digest(entry).slice(0, 12)
  const html = readFileSync(resolve(root, 'index.html'), 'utf8')
  assert.ok(html.includes('src="game.js?v=' + version + '"'))
  const { metafile } = await build({
    entryPoints: [entry],
    bundle: true,
    format: 'esm',
    metafile: true,
    write: false,
  })
  const files = {}
  for (const file of Object.keys(metafile.inputs).sort()) {
    if (resolve(file) === entry) continue
    const name = relative(root, file).split(sep).join('/')
    assert.ok(stage.test(name), name)
    const target = resolve('play', name)
    files[name] = digest(file)
    if (!existsSync(target)) copyFileSync(file, target)
    assert.equal(digest(target), files[name])
  }
  assert.ok(Object.keys(files).some((n) => n.startsWith('stages/crew-kit-')))
  writeFileSync(manifest, JSON.stringify({ version, files }, null, 2) + '\n')
  console.log('Kept previously published modules for', version, Object.keys(files))
}
