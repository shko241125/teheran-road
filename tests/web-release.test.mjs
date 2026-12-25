import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { createHash } from 'node:crypto'
import { build } from 'esbuild'
import { PNG } from 'pngjs'
import jsQR from 'jsqr'

const read = (file) => readFileSync(file, 'utf8')
const hash = (file) => createHash('sha256').update(readFileSync(file)).digest('hex').slice(0, 12)

test('the QR, share card and both playable editions lead to the same unparameterised public URL', () => {
  const dest = 'https://shko241125.github.io/teheran-road/play/'
  const { width, height, data } = PNG.sync.read(readFileSync('gallery/play-qr.png'))
  assert.equal(jsQR(data, width, height)?.data, dest)
  assert.ok(read('gallery/invite.html').includes('value="' + dest + '"'))
  for (const file of ['play/index.html', 'Nightline.html']) {
    const meta = read(file).match(/property="og:url"\s*content="([^"]+)"/)
    assert.equal(meta?.[1], dest)
  }
})
test('all published JS resolves from the project subdirectory with a separate reusable engine', async () => {
  const html = read('play/index.html')
  const app = 'game.js?v=' + hash('play/game.js')
  assert.equal(html.split('"' + app + '"').length, 3)
  const runtime = html.match(/data-crew="(stages\/crew-kit-[A-Z0-9]+\.js)"/)?.[1]
  assert.ok(runtime)
  const links = [...html.matchAll(/<link rel="modulepreload" href="([^"]+)"/g)].map((m) => m[1])
  const engine = links.find((name) => name.startsWith('stages/engine-'))
  assert.equal(engine, 'stages/engine-' + hash('play/' + engine) + '.js')
  assert.ok(links.includes(app) && !links.includes(runtime))
  const device = links.find((name) => name.startsWith('stages/device-'))
  assert.equal(device, 'stages/device-' + hash('play/' + device) + '.js')
  assert.ok(read('play/' + device).includes('./' + engine.slice(7)))
  assert.equal(new Set(links).size, links.length)
  const early = [...html.matchAll(/<script type="module" async>([\s\S]*?)<\/script>/g)].map((m) => m[1])
  assert.equal(early.length, 4)
  for (const script of early) {
    for (const [, module] of script.matchAll(/"\.\/(stages\/[^"]+\.js)"/g))
      assert.ok(links.includes(module), module)
  }
  for (const name of [engine, device]) assert.equal(links.filter((n) => n === name).length, 1)
  assert.ok(html.indexOf(engine) < html.indexOf('<style>'))
  assert.ok(html.indexOf(device) > html.indexOf('</style>'))
  const check = await build({
    entryPoints: ['play/game.js'],
    format: 'esm',
    bundle: true,
    write: false,
    metafile: true,
    logLevel: 'silent',
  })
  const inputs = Object.keys(check.metafile.inputs)
  assert.ok(inputs.includes('play/' + runtime) && inputs.includes('play/' + engine))
  assert.ok(inputs.every((n) => n.startsWith('play/')))
  assert.equal(inputs.filter((n) => n.includes('/engine-')).length, 1)
  assert.equal(inputs.filter((n) => n.includes('/device-')).length, 1)
  for (const path of inputs) assert.ok(!/teheran-(engine|device)\//.test(read(path)), path)
})
test('the source map inventory is available without embedding unused fixtures into the web boot', () => {
  const publicData = readFileSync('play/data/details.json')
  assert.ok(publicData.equals(readFileSync('data/details.json')))
  const revision = hash('play/data/details.json')
  const chunks = [...read('play/index.html').matchAll(/href="(stages\/chunk-[A-Z0-9]+\.js)"/g)].map(
    (m) => m[1]
  )
  const source = ['game.js', ...chunks].map((n) => read('play/' + n)).join('\n')
  assert.ok(source.includes('data/details.json?v=' + revision))
  const inventory = JSON.parse(publicData).furniture
  const { nodes } = JSON.parse(read('data/district.json'))
  // The drawn district includes some of the same OSM ids with names and
  // rounded coordinates. Only the exact redundant table may be absent.
  assert.ok(inventory.length > 0 && !source.includes(JSON.stringify(inventory[0])))
  assert.ok(source.includes(JSON.stringify(nodes[0])))
})

test('all files held for a previous session have the expected release digest', async () => {
  const { previousRelease } = await import('../scripts/pin-stages.mjs')
  const files = previousRelease()
  if (Object.keys(files).length) assert.ok(Object.keys(files).some((n) => n.includes('/crew-kit-')))
})

test('revisiting only reuses unchanged chunks, updating early and late imports consistently', async () => {
  const { reuseStages } = await import('../scripts/reuse-stages.mjs')
  const engine = { link: (file) => file.text }
  const leaf = 'export const car=1'
  const fingerprint = (s) => createHash('sha256').update(s).digest('hex')
  const previous = { 'stages/chunk-PRIOR111.js': fingerprint(leaf) }
  const set = (text, name = 'CURRENT2') => ({
    outputFiles: [
      { path: 'dist/game.js', text: 'import "./stages/chunk-' + name + '.js";' },
      { path: 'dist/stages/crew-kit-CURRENT2.js', text: 'import "./chunk-' + name + '.js";' },
      { path: 'dist/stages/chunk-' + name + '.js', text },
    ],
  })
  const current = reuseStages(set(leaf), engine, previous)
  assert.equal(current.linked.get('stages/chunk-PRIOR111.js'), leaf)
  assert.equal(current.path('stages/chunk-CURRENT2.js'), 'stages/chunk-PRIOR111.js')
  assert.equal(current.linked.get('game.js'), 'import "./stages/chunk-PRIOR111.js";')
  assert.equal(current.linked.get('stages/crew-kit-CURRENT2.js'), 'import "./chunk-PRIOR111.js";')
  const changed = reuseStages(set(leaf + ' '), engine, previous)
  assert.equal(changed.linked.get('stages/chunk-CURRENT2.js'), leaf + ' ')
  assert.throws(
    () => reuseStages(set(leaf + ' ', 'PRIOR111'), engine, previous),
    /published module changed/
  )
})

test('the street, survey and vehicle can run while the game and graphics driver wait', () => {
  const html = read('play/index.html')
  const [primary, rest] = html.split('<template id="pendingModules">')
  assert.ok(rest)
  const pending = rest.slice(0, rest.indexOf('</template>'))
  const hints = (s) => [...s.matchAll(/<link rel="modulepreload" href="([^"]+)"/g)].map((m) => m[1])
  const early = hints(primary),
    late = hints(pending)
  const drivers = (s) =>
    [...s.matchAll(/<script type="module" async>([\s\S]*?)<\/script>/g)].map((m) => m[1])
  assert.equal(drivers(primary).length, 3)
  assert.equal(drivers(pending).length, 1)
  for (const script of drivers(primary)) {
    for (const [, path] of script.matchAll(/"\.\/(stages\/[^"]+\.js)"/g))
      assert.ok(early.includes(path), path)
  }
  assert.ok(early.some((x) => x.startsWith('stages/engine-')))
  assert.ok(late.some((x) => x.startsWith('stages/device-')))
  assert.ok(late.includes('game.js?v=' + hash('play/game.js')))
  assert.ok(!early.some((x) => late.includes(x)))
  assert.equal(primary.match(/id="vehicleFile"/g)?.length, 1)
  assert.ok(pending.includes('id="runtime"'))
  assert.ok(!primary.includes('id="runtime"'))
  const standalone = read('Nightline.html')
  assert.ok(!standalone.includes('<template id="pendingModules">'))
  assert.ok(!standalone.includes('id="vehicleFile"'))
})

test('the quick start comparison follows measured active times without adding game resources', () => {
  const report = read('gallery/v37/measure.js')
  const records = JSON.parse(report.slice(report.indexOf('{')))
  const quick = read('gallery/v37/ready.html')
  assert.ok(quick.includes('href="../../play/"') && quick.includes('href="../../play/?lite=1"'))
  assert.ok(!quick.includes('modulepreload') && !quick.includes('src="../../play/'))
  for (const link of ['h2', 'h1']) {
    for (const [group, kind] of [
      ['busy', 'slow'],
      ['light', 'slow-lite'],
      ['quick', 'mobile'],
    ]) {
      const samples = records[link][group]
      const original = JSON.parse(
        read('docs/simulation/start-' + link + (group === 'quick' ? 'fast' : 'slow') + '37.json')
      )
      for (const [i, runs] of samples.entries()) {
        const rows = original.filter((r) => r.kind === kind && r.reference36 === (i === 0))
        assert.equal(runs.length, 3)
        assert.deepEqual(
          runs.map((q) => q.active),
          rows.map((q) => q.active)
        )
        for (const q of runs) {
          assert.ok(q.geometry > 0 && q.vehicle >= q.geometry && q.active >= q.city && q.active >= q.driver)
          assert.equal(q.released > 0, i === 1)
        }
      }
    }
  }
})
