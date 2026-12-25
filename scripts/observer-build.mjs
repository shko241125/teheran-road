import { build } from 'esbuild'
import { packMap } from './pack-map.mjs'
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { createHash } from 'node:crypto'
// This page deliberately has its own entry. None of the inspection HUD,
// recording controls or its copy of the map are loaded in the game.
export async function makeObserver() {
  const result = await build({
    entryPoints: ['studio/observer.js'],
    bundle: true,
    minify: true,
    write: false,
    format: 'iife',
    target: 'es2020',
    loader: { '.jpg': 'dataurl', '.wasm': 'binary', '.txt': 'text' },
    plugins: [packMap],
  })
  const output = 'gallery/v26'
  mkdirSync(output, { recursive: true })
  const get = (f) => readFileSync('studio/observer.' + f, 'utf8')
  const script = result.outputFiles[0].contents
  const hash = createHash('sha256').update(script).digest('hex').slice(0, 12)
  writeFileSync(output + '/observer.js', script)
  const licenses = ['Three', 'Pretendard', 'Barlow', 'Data']
    .map((n) => readFileSync('public/licenses/' + n + '.txt', 'utf8').replaceAll('--', '- -'))
    .join('\n')
  const page = get('html')
    .replace('/*STYLE*/', () => get('css'))
    .replace('<!--RIGHTS-->', () => '<!--\n' + licenses + '\n-->')
    .replace('observer.js"', 'observer.js?v=' + hash + '"')
  writeFileSync(output + '/road.html', page)
  console.log('Traffic camera', hash, script.length, 'bytes')
}
if (process.argv[1]?.endsWith('/observer-build.mjs')) await makeObserver()
