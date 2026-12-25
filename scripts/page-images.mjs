import { basename } from 'node:path'
import { readFileSync } from 'node:fs'
import { createHash } from 'node:crypto'

// HTMLImageElement and TextureLoader resolve paths against the document,
// even when the importing JS module was placed one level down in stages/.
// Keep the same URLs on a bare server and in the published /play/ folder.
export function pageImages() {
  const files = new Map()
  const plugin = {
    name: 'document-relative-image',
    setup(builder) {
      builder.onLoad({ filter: /\.jpg$/ }, ({ path }) => {
        const bytes = readFileSync(path)
        const url = 'media/' + basename(path)
        if (files.has(url) && !files.get(url).equals(bytes)) throw Error('Ambiguous image name ' + url)
        files.set(url, bytes)
        const stamp = createHash('sha256').update(bytes).digest('hex').slice(0, 12)
        return { loader: 'js', contents: 'export default ' + JSON.stringify('./' + url + '?v=' + stamp) }
      })
    },
  }
  return { files, plugin }
}
