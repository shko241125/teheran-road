import { build } from 'esbuild'
import { cpSync, mkdirSync, copyFileSync, readFileSync, writeFileSync } from 'node:fs'
import { createHash } from 'node:crypto'
import { relative } from 'node:path'
const id = (buf) => createHash('sha256').update(buf).digest('hex').slice(0, 12)
const html = readFileSync('public/index.html', 'utf8'),
  css = readFileSync('public/style.css', 'utf8')
const shared = {
  entryPoints: ['src/game.js'],
  minify: true,
  bundle: true,
  format: 'iife',
  target: 'es2020',
  write: false,
  logLevel: 'warning',
}
const loaders = { '.wasm': 'binary', '.txt': 'text' }
const [embedded, web] = await Promise.all([
  build({ ...shared, loader: { ...loaders, '.jpg': 'dataurl' } }),
  build({
    ...shared,
    loader: { ...loaders, '.jpg': 'file' },
    outdir: 'dist',
    assetNames: 'media/[name]',
    entryNames: 'game',
  }),
])
const entry = web.outputFiles.find((f) => f.path.endsWith('/game.js'))
if (!entry || entry.contents.length > 3500000)
  throw Error('Web entry size budget exceeded, check for inline assets')
const version = id(entry.contents)
const webHTML = html
  .replaceAll('"game.js"', '"game.js?v=' + version + '"')
  .replaceAll('"style.css"', '"style.css?v=' + id(css) + '"')
for (const dir of ['dist', 'play']) {
  mkdirSync(dir + '/data', { recursive: true })
  mkdirSync(dir + '/media', { recursive: true })
  mkdirSync(dir + '/fonts', { recursive: true })
  for (const f of web.outputFiles) writeFileSync(dir + '/' + relative('dist', f.path), f.contents)
  for (const name of ['licenses', 'audio']) cpSync('public/' + name, dir + '/' + name, { recursive: true })
  for (const font of ['speed', 'lean'])
    copyFileSync('public/fonts/' + font + '.woff2', dir + '/fonts/' + font + '.woff2')
  for (const name of ['corridor', 'district', 'footpaths', 'drive-grid', 'details'])
    copyFileSync('data/' + name + '.json', dir + '/data/' + name + '.json')
  writeFileSync(dir + '/style.css', css)
  writeFileSync(dir + '/index.html', webHTML)
}
// Keep old web bookmarks lightweight. This redirect never runs in a downloaded file.
const oldBookmark = `<script>if(location.hostname==='shko241125.github.io'&&location.pathname==='/teheran-road/Nightline.html'){location.replace('play/'+location.search+location.hash)}</script>`
const standalone = html
  .replace('<head>', '<head>' + oldBookmark)
  .replace(/<link rel="preload" href="game\.js"[^>]*>/, '')
  .replace(/<link rel="stylesheet" href="style\.css"\s*\/?\s*>/, () => '<style>' + css + '</style>')
  .replace(
    '<script id="runtime" src="game.js"></script>',
    () =>
      '<script id="runtime">' +
      embedded.outputFiles[0].text.replaceAll('</script', '<\\/script') +
      '</script>'
  )
  .replace(
    /(fonts|audio)\/([a-z]+)\.(woff2|mp3)/g,
    (url, kind, _, ext) =>
      'data:' +
      (kind === 'fonts' ? 'font/woff2' : 'audio/mpeg') +
      ';base64,' +
      readFileSync('public/' + url, 'base64')
  )
if (
  standalone.includes('href="style.css"') ||
  /(?:src|href)="game\.js/.test(standalone) ||
  !standalone.includes('data:font/woff2') ||
  !standalone.includes('data:audio/mpeg')
)
  throw Error('Standalone asset embedding failed')
writeFileSync('Nightline.html', standalone)
cpSync('gallery', 'dist/showcase/gallery', { recursive: true })
mkdirSync('dist/showcase/public/fonts', { recursive: true })
writeFileSync(
  'dist/showcase/index.html',
  readFileSync('index.html', 'utf8').replaceAll('href="play/index.html"', 'href="../index.html"')
)
writeFileSync('dist/showcase/Nightline.html', standalone)
for (const font of ['speed', 'lean'])
  copyFileSync('public/fonts/' + font + '.woff2', 'dist/showcase/public/fonts/' + font + '.woff2')
console.log(
  'Web build',
  version,
  entry.contents.length,
  'bytes. Offline HTML',
  Buffer.byteLength(standalone),
  'bytes.'
)
