import { readFileSync, existsSync, mkdirSync, writeFileSync, copyFileSync } from 'node:fs'
import { build } from 'esbuild'
import { createHash } from 'node:crypto'
import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
const names = ['Haesol-Ascent', 'Seolho-S', 'Haetae-GT']
const html = (name) => readFileSync(name, 'utf8')
const sources = 'studio'
export async function makeStudio() {
  if (!names.every((n) => existsSync('models/' + n + '.glb'))) return false
  const dir = 'dist/studio/'
  mkdirSync(dir + 'fonts', { recursive: true })
  const files = names.map((n, i) => {
    const file = n + '.glb',
      data = readFileSync('models/' + file)
    const version = createHash('sha256').update(data).digest('hex').slice(0, 12)
    const notes = JSON.parse(html('docs/simulation/' + ['ascent', 'seolho', 'haetae'][i] + '-asset.json'))
    if (data.length !== notes.bytes) throw Error('Refresh GLB report for ' + n)
    const { meshes, triangles } = notes.restored
    writeFileSync(dir + file, data)
    return { file, version, meshes, triangles, bytes: data.length }
  })
  const compiled = await build({
    entryPoints: [resolve(sources, 'studio.js')],
    target: 'es2020',
    format: 'iife',
    bundle: true,
    write: false,
    minify: true,
    define: { STUDIO_MANIFEST: JSON.stringify(files) },
  })
  const code = compiled.outputFiles[0].text.replaceAll('</script', '<\\/script')
  const css = html(sources + '/studio.css')
  const frame = html(sources + '/studio.html')
    .replace('/*STUDIO_SCRIPT*/', () => code)
    .replace('<!--THREE_LICENSE-->', () =>
      ['Three', 'Barlow', 'Pretendard']
        .map((n) => '<!--\n' + html('public/licenses/' + n + '.txt').replaceAll('--', '- -') + '\n-->')
        .join('\n')
    )
  for (const f of ['lean', 'speed'])
    copyFileSync('public/fonts/' + f + '.woff2', dir + 'fonts/' + f + '.woff2')
  writeFileSync(
    dir + 'index.html',
    frame.replace('/*STUDIO_CSS*/', () => css)
  )
  const local = frame
    .replace('/*STUDIO_CSS*/', () =>
      css.replace(
        /fonts\/(lean|speed)\.woff2/g,
        (src) => 'data:font/woff2;base64,' + readFileSync('public/' + src, 'base64')
      )
    )
    .replace('<!--GLB_DATA-->', () =>
      files
        .map(
          ({ file }, i) =>
            '<script type="application/octet-stream" id="model' +
            i +
            '">' +
            readFileSync('models/' + file, 'base64') +
            '</script>'
        )
        .join('\n')
    )
    .replace('id="playGame"', 'id="playGame" hidden')
  if (
    ![
      'id="model0"',
      'id="model1"',
      'id="model2"',
      'id="set"',
      'id="window"',
      'id="get"',
      'id="playGame" hidden',
    ].every((token) => local.includes(token))
  )
    throw Error('Offline studio document incomplete')
  writeFileSync('models/Studio.html', local)
  const journal = 'dist/showcase/index.html'
  if (existsSync(journal)) {
    const before = html(journal)
    const after = before.replace('<html lang="ko">', '<html lang="ko" data-studio="../studio/">')
    if (before !== after) writeFileSync(journal, after)
  }
  console.log(
    'Studio',
    files.map((f) => f.file),
    Buffer.byteLength(local)
  )
  return true
}
if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url) && !(await makeStudio()))
  throw Error('Run both GLB exports before building the 3D studio')
