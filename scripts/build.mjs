import { costumePacker } from './pack-looks.mjs'
import { isolFiles } from '../src/isol-looks.js'
import { guardianAsset } from './opengame.mjs'
import { cast } from '../src/cast-list.js'
import { gzipSync } from 'node:zlib'
import { reuseStages } from './reuse-stages.mjs'
import { previousRelease } from './pin-stages.mjs'
import { pageImages } from './page-images.mjs'
import { makeObserver } from './observer-build.mjs'
import { renderModule } from './render-module.mjs'
import { startZone } from './start-zone.mjs'
import { makeStudio } from './studio-build.mjs'
import { roofFor } from '../src/roof-book.js'
import { packMap, encodeMap, elevations } from './pack-map.mjs'
import { splitSurroundings, unpackSurroundings } from '../src/perimeter.js'
import { deepStrictEqual } from 'node:assert'
import { resolve } from 'node:path'
import { build, transform } from 'esbuild'
import {
  cpSync,
  mkdirSync,
  copyFileSync,
  readFileSync,
  writeFileSync,
  readdirSync,
  renameSync,
} from 'node:fs'
import { createHash } from 'node:crypto'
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
const guardianBytes = gzipSync(await guardianAsset())
const guardianPlugin = {
  name: 'yellow-umbrella',
  setup(b) {
    b.onResolve({ filter: /^nightline:layla$/ }, () => ({ path: 'layla', namespace: 'rescue' }))
    b.onLoad({ filter: /.*/, namespace: 'rescue' }, () => ({ contents: guardianBytes, loader: 'binary' }))
  },
}
const loaders = { '.pelt': 'binary', '.css': 'text', '.wasm': 'binary', '.txt': 'text', '.webp': 'dataurl' }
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
const zone = startZone(JSON.parse(readFileSync('data/corridor.json')))
const district = JSON.parse(readFileSync('data/district.json'))
const { seed, later, limits } = splitSurroundings(district)
const [, [, num, stream]] = encodeMap({ context: later })
const otherHeights = elevations(later, roofFor)
const background = JSON.stringify([num, stream, otherHeights])
const layer = {
  ...limits,
  elevations: otherHeights.length,
  bytes: stream.length,
  url: 'data/skyline.json?v=' + id(background),
}
deepStrictEqual(
  { ...seed, context: unpackSurroundings(seed.context, layer, JSON.parse(background)) },
  district
)
// The street inventory is part of the source-data download. The
// scene draws surveyed walkways, façades, plazas and building parts.
const splitDetails = {
  name: 'public-inventory',
  setup(builder) {
    builder.onLoad({ filter: /[/\\]details\.json$/ }, ({ path }) => {
      const file = readFileSync(path)
      const { furniture, ...used } = JSON.parse(file)
      return {
        loader: 'json',
        contents: JSON.stringify({ ...used, url: 'data/details.json?v=' + id(file) }),
      }
    })
  },
}
const webBook = {
  name: 'public-register',
  setup(builder) {
    builder.onLoad({ filter: /[/\\]register\.json$/ }, ({ path }) => ({
      loader: 'json',
      contents: JSON.stringify({ url: 'data/register.json?v=' + id(readFileSync(path)) }),
    }))
  },
}
const splitPerimeter = {
  name: 'split-background',
  setup(builder) {
    builder.onLoad({ filter: /[/\\]district\.json$/ }, () => {
      const [, args] = encodeMap({ ...seed, layer })
      args.push(elevations(seed.context, roofFor))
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
const pictures = pageImages()
const engine = await renderModule()
const warmEntries = ['early-body.js', 'early-display.js', 'early-survey.js', 'early-city.js']
const [embedded, web] = await Promise.all([
  build({ ...shared, loader: { ...loaders, '.jpg': 'dataurl' }, plugins: [packMap, guardianPlugin] }),
  build({
    ...shared,
    entryPoints: ['src/game.js', ...warmEntries.map((name) => 'src/' + name)],
    loader: loaders,
    logOverride: { 'import-is-undefined': 'error' },
    charset: 'utf8',
    plugins: [
      guardianPlugin,
      pictures.plugin,
      engine.plugin,
      zone.plugin,
      splitPerimeter,
      packMap,
      splitGrid,
      webBook,
      splitDetails,
    ],
    outdir: 'dist',
    entryNames: '[name]',
    format: 'esm',
    splitting: true,
    chunkNames: 'stages/[name]-[hash]',
    metafile: true,
  }),
])
const entry = web.outputFiles.find((f) => f.path.endsWith('/game.js'))
if (!entry || entry.contents.length > 3500000)
  throw Error('Web entry size budget exceeded, check for inline assets')
const previous = previousRelease()
const releases = reuseStages(web, engine, previous)
const version = id(releases.linked.get('game.js'))
const stagePaths = Object.entries(web.metafile.outputs).filter(
  ([k]) => k.startsWith('dist/stages/') && k.endsWith('.js')
)
const kitPath = stagePaths.find(([, info]) => info.entryPoint === 'src/crew-kit.js')?.[0].slice(5)
const grovePath = stagePaths.find(([, info]) => info.entryPoint === 'src/grove-scene.js')?.[0].slice(5)
if (!kitPath || !grovePath) throw Error('Missing character or garden module')
const eager = new Set([engine.path, engine.device])
function visit(path) {
  for (const item of web.metafile.outputs[path].imports) {
    if (item.kind !== 'import-statement' || item.external) continue
    const relative = item.path.slice(5)
    if (eager.has(relative)) continue
    eager.add(relative)
    visit(item.path)
  }
}
visit('dist/game.js')
const preload = (path) => '<link rel="modulepreload" href="' + path + '" fetchpriority="high">'
const starters = warmEntries.map((name) => {
  const code = releases.linked.get(name)
  if (!code || code.length > 1800 || /<\/script/i.test(code))
    throw Error('Unsafe or missing bootstrap ' + name)
  releases.linked.delete(name)
  for (const item of web.metafile.outputs['dist/' + name].imports) {
    if (!eager.has(item.path.slice(5))) throw Error('Unexpected early dependency ' + item.path)
  }
  return '<script type="module" async>' + code + '</script>'
})
// Begin the vehicle, survey and street builders together. Fetch the
// graphics driver and game when the vehicle model arrives, so they
// share the second part of the transfer with geometry preparation.
const initial = new Set([engine.path])
const first = [],
  second = []
for (const [i, name] of warmEntries.entries()) {
  if (name === 'early-display.js') {
    second.push(starters[i])
    continue
  }
  first.push(starters[i])
  for (const item of web.metafile.outputs['dist/' + name].imports) initial.add(item.path.slice(5))
}
const body = [...initial].filter((path) => web.metafile.outputs['dist/' + path]?.inputs['src/models.js'])
if (body.length !== 1 || initial.has(engine.device)) throw Error('Expected vehicle model before driver')
const startLinks = [...initial]
  .filter((path) => path !== engine.path)
  .map((path) => {
    const line = preload(releases.path(path))
    return path === body[0]
      ? line.replace('>', ' id="vehicleFile" onload="this.dataset.done=1" onerror="this.dataset.done=1">')
      : line
  })
  .join('')
const lateLinks = [...eager]
  .filter((path) => !initial.has(path))
  .map(releases.path)
  .map(preload)
  .join('')
const driveScripts =
  first.join('') + '<template id="pendingModules">' + lateLinks + preload('game.js') + second.join('')
// Modulepreload may complete before the bottom of the document is parsed.
// A non-supporting browser starts everything immediately. A browser that
// omits the link event still dispatches the window load event.
function resumeModules() {
  const file = document.getElementById('vehicleFile')
  const later = document.getElementById('pendingModules')
  function run() {
    if (!later.isConnected) return
    performance.mark('lane-two')
    const contents = later.content
    later.remove()
    for (const el of [...contents.children]) {
      if (el.tagName === 'LINK') document.head.appendChild(el)
      else {
        const s = document.createElement('script')
        for (const a of el.attributes) s.setAttribute(a.name, a.value)
        s.textContent = el.textContent
        document.body.appendChild(s)
      }
    }
  }
  if (file.dataset.done || !file.relList?.supports?.('modulepreload')) run()
  else {
    file.addEventListener('load', run, { once: true })
    file.addEventListener('error', run, { once: true })
    window.addEventListener('load', run, { once: true })
  }
}
const go =
  '</template><script>' +
  (await transform('(' + resumeModules.toString() + ')()', { target: 'es2020', minify: true })).code +
  '</script>'
const originalCSS = css.replace(
  'src: url(fonts/lean.woff2);',
  `src:url(fonts/initial.woff2); font-display:swap; }
@font-face{font-family:ui;src:url(fonts/extra.woff2);unicode-range:${readFileSync('public/fonts/ranges.txt', 'utf8').trim()};`
)
// Keep the two typefaces out of the transfer queue while the 3D game downloads.
// The inert template activates after the first frame and the character module
// (or the short grace period). System fonts keep controls usable meanwhile.
const webCSS = (
  await transform(originalCSS, { loader: 'css', charset: 'utf8', minify: true, target: 'es2020' })
).code
const faces = []
const instantCSS = webCSS.replace(/@font-face\s*\{[^{}]*\}/g, (face) => {
  faces.push(face)
  return ''
})
if (faces.length !== 3 || instantCSS.includes('woff2')) throw Error('Unexpected web font layout')
const preloadKit =
  '<script>if(new URLSearchParams(location.search).has("studio")||/[?&](?:mission=(?:paper|summer|pace)|visit=plaza|visit=glass|visit=steel|visit=grove)(?:&|$)/.test(location.search)){const link=document.createElement("link");link.rel="modulepreload";link.href="' +
  kitPath +
  '";document.head.append(link);if(new URLSearchParams(location.search).get("visit")==="grove"){const g=link.cloneNode(false);g.href="' +
  grovePath +
  '";document.head.append(g)}}</script>'
const webHTML = html
  .replace(/>\s*\n\s*</g, '><')
  .replace(/<link rel="preload" href="game\.js"[^>]*>/, () => preload(engine.path) + preloadKit)
  .replace(
    '<script id="runtime"',
    () =>
      driveScripts +
      '<script id="runtime" type="module" data-crew="' +
      kitPath +
      '" data-grove="' +
      grovePath +
      '"'
  )
  .replace('src="game.js"></script>', () => 'src="game.js"></script>' + go)
  .replaceAll('"game.js"', '"game.js?v=' + version + '"')
  .replace(
    /<link rel="stylesheet" href="style\.css"\s*\/?\s*>/,
    () =>
      '<style>' +
      instantCSS +
      '</style>' +
      startLinks +
      '<template id="webFonts"><style>' +
      faces.join('') +
      '</style></template>'
  )
for (const dir of ['dist', 'play']) {
  mkdirSync(dir + '/stages', { recursive: true })
  mkdirSync(dir + '/data', { recursive: true })
  mkdirSync(dir + '/media', { recursive: true })
  for (const [path, bytes] of pictures.files) writeFileSync(dir + '/' + path, bytes)
  mkdirSync(dir + '/fonts', { recursive: true })
  for (const [name, text] of releases.linked) writeFileSync(dir + '/' + name, text)
  writeFileSync(dir + '/' + engine.path, engine.data)
  writeFileSync(dir + '/' + engine.device, engine.driver)
  writeFileSync(dir + '/' + engine.actors, engine.player)
  // Only Pages needs the previous release. Retire older assets and all
  // intermediate bundles outside the distribution.
  for (const file of readdirSync(dir + '/stages')) {
    if (
      !/^(?:(?:crew-kit|grove-scene|puppy|yellow-coat|field-unit|chunk)-[A-Z0-9]{8}|(?:engine|device|actors)-[a-f0-9]{12})\.js$/.test(
        file
      ) ||
      (dir === 'play' && previous['stages/' + file]) ||
      releases.linked.has('stages/' + file) ||
      'stages/' + file === engine.path ||
      'stages/' + file === engine.actors ||
      'stages/' + file === engine.device
    )
      continue
    const old = dir + '/stages/' + file
    const archive = '.tools/previous-modules/' + dir + '/' + id(readFileSync(old))
    mkdirSync(archive, { recursive: true })
    renameSync(old, archive + '/' + file)
  }
  for (const name of ['licenses', 'audio']) cpSync('public/' + name, dir + '/' + name, { recursive: true })
  for (const font of ['speed', 'initial', 'extra'])
    copyFileSync('public/fonts/' + font + '.woff2', dir + '/fonts/' + font + '.woff2')
  for (const name of [
    'corridor',
    'district',
    'footpaths',
    'drive-grid',
    'details',
    'register',
    'centerfield',
  ])
    copyFileSync('data/' + name + '.json', dir + '/data/' + name + '.json')
  writeFileSync(dir + '/data/skyline.json', background)
  writeFileSync(dir + '/data/west.json', zone.extra)
  writeFileSync(dir + '/style.css', webCSS)
  writeFileSync(dir + '/index.html', webHTML)
}
// For reloading across releases retain the unmodified esbuild filenames
// in an isolated copy. Only generated module paths and version keys may
// differ, so both candidates originate from one compilation.
if (process.argv.includes('--warm-control')) {
  const dir = '.tools/raw28/play'
  cpSync('play', dir, { recursive: true })
  const raw = reuseStages(web, engine, {})
  const key = id(raw.linked.get('game.js'))
  let control = webHTML.replaceAll('game.js?v=' + version, 'game.js?v=' + key)
  for (const [name, code] of raw.linked) {
    control = control
      .replaceAll('"' + releases.path(name) + '"', '"' + name + '"')
      .replaceAll('"./' + releases.path(name) + '"', '"./' + name + '"')
    writeFileSync(dir + '/' + name, code)
  }
  writeFileSync(dir + '/index.html', control)
}
// Keep old web bookmarks lightweight. This redirect never runs in a downloaded file.
const oldBookmark = `<script>if(location.hostname==='shko241125.github.io'&&location.pathname==='/teheran-road/Nightline.html'){location.replace('play/'+location.search+location.hash)}</script>`
// The published GLBs are the canonical assets. Only the local single-file
// edition needs a lossless embedded copy. Decode one on demand, never at boot.
mkdirSync('dist/characters', { recursive: true })
const packLook = costumePacker(readFileSync('play/characters/han_isol.glb'))
const people = [...isolFiles.map((id) => ({ id })), ...cast]
  .map(({ id }) => {
    const file = 'characters/' + id + '.glb'
    copyFileSync('play/' + file, 'dist/' + file)
    const glb = readFileSync('play/' + file)
    const isOutfit = id.startsWith('han_isol_')
    const data = gzipSync(isOutfit ? packLook(glb) : glb, { level: 9 }).toString('base64')
    return (
      '<script type="application/octet-stream" ' +
      (isOutfit ? 'data-outfit ' : '') +
      'id="glb-' +
      id +
      '">' +
      data +
      '</script>'
    )
  })
  .join('')
mkdirSync('dist/vehicles', { recursive: true })
const motors = (await import('../src/vehicle-fit.js')).vehicleFit
  .map(({ key }) => {
    const name = 'vehicles/' + key + '.glb'
    copyFileSync('play/' + name, 'dist/' + name)
    const zipped = gzipSync(readFileSync('play/' + name), { level: 9 }).toString('base64')
    return '<script type="application/octet-stream" id="vehicle-' + key + '">' + zipped + '</script>'
  })
  .join('')
const standalone = html
  .replace('<script id="runtime"', () => people + motors + '<script id="runtime"')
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
await makeObserver()
cpSync('gallery', 'dist/showcase/gallery', { recursive: true })
writeFileSync(
  'dist/showcase/gallery/invite.html',
  readFileSync('gallery/invite.html', 'utf8').replaceAll('href="../play/', 'href="../../index.html')
)
writeFileSync(
  'dist/showcase/gallery/v34/garden.html',
  readFileSync('gallery/v34/garden.html', 'utf8').replaceAll('href="../../play/', 'href="../../../')
)
writeFileSync(
  'dist/showcase/gallery/v35/pass.html',
  readFileSync('gallery/v35/pass.html', 'utf8').replaceAll('href="../../play/', 'href="../../../')
)
writeFileSync(
  'dist/showcase/gallery/v36/line.html',
  readFileSync('gallery/v36/line.html', 'utf8').replaceAll('href="../../play/', 'href="../../../')
)
writeFileSync(
  'dist/showcase/gallery/v37/ready.html',
  readFileSync('gallery/v37/ready.html', 'utf8').replaceAll('href="../../play/', 'href="../../../')
)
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
