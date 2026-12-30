import { relative, sep, basename } from 'node:path'
import { createHash } from 'node:crypto'

// Esbuild's generated chunk name can change when only a lazy sibling
// changes. Reuse a previous leaf URL if every byte is identical. Renaming
// importers blindly could alias two different module bodies at one URL.
export function reuseStages(web, engine, previous) {
  const rename = new Map()
  const fingerprint = (bytes) => createHash('sha256').update(bytes).digest('hex')
  const outputs = new Map()
  for (const file of web.outputFiles) {
    const name = relative('dist', file.path).split(sep).join('/')
    outputs.set(name, engine.link(file))
  }
  for (const [name, text] of outputs) {
    if (
      !name.startsWith('stages/chunk-') ||
      /"(?:\.\/|\.\.\/)(?:crew-kit|grove-scene|puppy|yellow-coat|field-unit|chunk)-/.test(text)
    )
      continue
    const hash = fingerprint(text)
    const same = Object.keys(previous).find((k) => k.startsWith('stages/chunk-') && previous[k] === hash)
    if (same && same !== name && !outputs.has(same)) rename.set(name, same)
  }
  const path = (name) => rename.get(name) || name
  const linked = new Map()
  for (const [name, code] of outputs) {
    let text = code
    for (const [before, after] of rename) {
      const root = name.startsWith('stages/') ? './' : './stages/'
      text = text.replaceAll(
        JSON.stringify(root + basename(before)),
        JSON.stringify(root + basename(after))
      )
    }
    if (previous[path(name)] && previous[path(name)] !== fingerprint(text))
      throw Error('A published module changed at ' + path(name))
    linked.set(path(name), text)
  }
  return { path, linked }
}
