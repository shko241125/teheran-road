import { makeStudio } from './studio-build.mjs'
import { packMap, encodeMap } from './pack-map.mjs'
import { splitSurroundings, unpackSurroundings } from '../src/perimeter.js'
import { deepStrictEqual } from 'node:assert'
import { resolve } from 'node:path'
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
// Free-roam routing is requested from the atlas. Keep the graph in the
// offline build, and keep its small coordinate header in the web entry.
const splitGrid = {
  name: 'split-route-grid',
  setup(build) {
    build.onLoad({ filter: /[/\\]drive-grid\.json$/ }, ({ path }) => {
      const source = readFileSync(path)
      const { fees, links, ...header } = JSON.parse(source)
      return {
        loader: 'json',
        contents: JSON.stringify({ ...header, url: 'data/drive-grid.json?v=' + id(source) }),
      }
    })
  },
}
const district = JSON.parse(readFileSync('data/district.json'))
const { seed, later, limits } = splitSurroundings(district)
const [, [, num, stream]] = encodeMap({ context: later })
const background = JSON.stringify([num, stream])
const layer = { ...limits, bytes: stream.length, url: 'data/skyline.json?v=' + id(background) }
deepStrictEqual(
  { ...seed, context: unpackSurroundings(seed.context, layer, JSON.parse(background)) },
  district
)
const splitPerimeter = {
  name: 'split-background',
  setup(builder) {
    builder.onLoad({ filter: /[/\\]district\.json$/ }, () => {
      const [, args] = encodeMap({ ...seed, layer })
      const params = args.map((a) => JSON.stringify(a))
      return {
        loader: 'js',
        resolveDir: resolve('src'),
        contents:
          "import {unpackContext} from './unpack-map.js';export default unpackContext(" +
          params.join(',') +
          ');',
      }
    })
  },
}
const [embedded, web] = await Promise.all([
  build({ ...shared, loader: { ...loaders, '.jpg': 'dataurl' }, plugins: [packMap] }),
  build({
    ...shared,
    loader: { ...loaders, '.jpg': 'file' },
    plugins: [splitPerimeter, packMap, splitGrid],
    outdir: 'dist',
    assetNames: 'media/[name]',
    entryNames: 'game',
  }),
])
const entry = web.outputFiles.find((f) => f.path.endsWith('/game.js'))
if (!entry || entry.contents.length > 3500000)
  throw Error('Web entry size budget exceeded, check for inline assets')
const version = id(entry.contents)
const webCSS = css.replace(
  'src: url(fonts/lean.woff2);',
  `src:url(fonts/initial.woff2); font-display:swap; }
@font-face{font-family:ui;src:url(fonts/extra.woff2);unicode-range:${readFileSync('public/fonts/ranges.txt', 'utf8').trim()};`
)
// Keep the two typefaces out of the transfer queue while the 3D game downloads.
// A template is inert. Activating it on the first playable frame preserves the
// normal font cascade while allowing the controls to work on the system fonts.
const faces = []
const instantCSS = webCSS.replace(/@font-face\s*\{[^{}]*\}/g, (face) => {
  faces.push(face)
  return ''
})
if (faces.length !== 3 || instantCSS.includes('woff2')) throw Error('Unexpected web font layout')
const webHTML = html
  .replaceAll('"game.js"', '"game.js?v=' + version + '"')
  .replace(
    /<link rel="stylesheet" href="style\.css"\s*\/?\s*>/,
    () =>
      '<style>' +
      instantCSS +
      '</style><template id="webFonts"><style>' +
      faces.join('') +
      '</style></template>'
  )
for (const dir of ['dist', 'play']) {
  mkdirSync(dir + '/data', { recursive: true })
  mkdirSync(dir + '/media', { recursive: true })
  mkdirSync(dir + '/fonts', { recursive: true })
  for (const f of web.outputFiles) writeFileSync(dir + '/' + relative('dist', f.path), f.contents)
  for (const name of ['licenses', 'audio']) cpSync('public/' + name, dir + '/' + name, { recursive: true })
  for (const font of ['speed', 'initial', 'extra'])
    copyFileSync('public/fonts/' + font + '.woff2', dir + '/fonts/' + font + '.woff2')
  for (const name of ['corridor', 'district', 'footpaths', 'drive-grid', 'details'])
    copyFileSync('data/' + name + '.json', dir + '/data/' + name + '.json')
  writeFileSync(dir + '/data/skyline.json', background)
  writeFileSync(dir + '/style.css', webCSS)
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
await makeStudio()
