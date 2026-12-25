import { build } from 'esbuild'
import { resolve, basename } from 'node:path'
import { fileURLToPath } from 'node:url'
import fs from 'node:fs'
import assert from 'node:assert/strict'

// Compile a separately instrumented version. The game ships no sampling
// paths. Recreate the realm per trial to include cache and JIT warm-up.
export async function coachProfile({ open, checks }) {
  const root = fileURLToPath(new URL('..', import.meta.url))
  const from = process.argv.find((a) => /^--prior\d\d$/.test(a))?.slice(7)
  const base = from ? resolve(root, '.tools/prior' + from) : root
  const manifest = {
    'models.js': {
      start: 'const paint = coachFinish',
      wheels: 'const body = buildBody',
      body: 'const { wipe, lights } = haetae',
      old: 'const trimLights = haetaeFascia',
      lights: 'const tickCab = cockpit',
      batch: 'const jets = []',
    },
    'haetae.js': { flank: 'wipe=gtGlass', glass: 'gtNose(g,chart', front: 'wing=gtTail' },
    'gt-tail.js': { back: 'diffuser(g,paint,reverse)', diffuser: 'return wing(g,chart' },
  }
  const inject = {
    name: 'coach-timers',
    setup(tool) {
      tool.onLoad({ filter: /[/\\](models|haetae|gt-tail)\.js$/ }, ({ path }) => {
        let src = fs.readFileSync(path, 'utf8')
        for (const [name, needle] of Object.entries(manifest[basename(path)])) {
          const sig = needle
            .replaceAll(' ', '')
            .split('')
            .map((c) => ('(){}[].*+?|^$'.includes(c) ? '\\' + c : c))
            .join('\\s*')
          src = src.replace(new RegExp('^( +)(' + sig + ')', 'm'), `$1performance.mark('car-${name}');$2`)
        }
        if (basename(path) === 'models.js')
          src = src
            .replace('  bake(g)\n  const jets', '  performance.mark("car-interior");bake(g)\n  const jets')
            .replace(
              /(const tickCab\s*=\s*cockpit\(g,\s*0(?:,\s*cabinMap)?\))/,
              '$1;performance.mark("car-cab")'
            )
        return { contents: src, loader: 'js' }
      })
    },
  }
  const bin = await build({
    stdin: {
      contents: `import {coupe} from './src/models.js';import {cabinMap} from './src/map.js';window.bench=()=>{const car=coupe(cabinMap);performance.mark("car-ready");let tris=0,calls=0;car.root.traverseVisible(n=>{if(n.isMesh){tris+=(n.geometry.index?.count??n.geometry.attributes.position.count)/3;calls++}});return {tris,calls,marks:performance.getEntriesByType('mark').filter(m=>m.name.startsWith('car-')).map(m=>[m.name.slice(4),m.startTime])}}`,
      resolveDir: base,
    },
    bundle: true,
    write: false,
    format: 'iife',
    target: 'es2020',
    minify: true,
    loader: { '.jpg': 'dataurl', '.txt': 'text', '.wasm': 'binary' },
    plugins: [inject],
  })
  const records = []
  for (let i = 0; i < 5; i++) {
    const page = await open(880, 520)
    await page.addScriptTag({ content: bin.outputFiles[0].text })
    const { tris, calls, marks } = await page.evaluate(() => window.bench())
    assert.ok(tris > 50000)
    await page.close()
    const stages = Object.fromEntries(
      marks.slice(1).map(([k, t], j) => [k, Math.round((t - marks[j][1]) * 10) / 10])
    )
    stages.total = Math.round((marks.at(-1)[1] - marks[0][1]) * 10) / 10
    records.push({ tris, calls, ...stages })
  }
  const median = Object.fromEntries(
    Object.keys(records[0]).map((k) => [k, records.map((r) => r[k]).sort((a, b) => a - b)[2]])
  )
  console.log(median)
  checks.push('Five independent car builds, CPU only')
  const key = process.argv.find((a) => /^--tag=[a-z0-9-]+$/.test(a))?.slice(6) ?? 'current'
  fs.writeFileSync(
    'docs/simulation/coach-' + key + '.json',
    JSON.stringify({ median, records }, null, 2) + '\n'
  )
}
