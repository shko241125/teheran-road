import { build } from 'esbuild'
import { cpSync, mkdirSync, copyFileSync, readFileSync, writeFileSync } from 'node:fs'
mkdirSync('dist/data', { recursive: true })
cpSync('public', 'dist', { recursive: true })
copyFileSync('data/corridor.json', 'dist/data/corridor.json')
copyFileSync('data/district.json', 'dist/data/district.json')
copyFileSync('data/footpaths.json', 'dist/data/footpaths.json')
copyFileSync('data/drive-grid.json', 'dist/data/drive-grid.json')
const bundle = await build({
  entryPoints: ['src/game.js'],
  minify: true,
  bundle: true,
  format: 'iife',
  target: 'es2020',
  write: false,
  loader: { '.wasm': 'binary', '.jpg': 'dataurl', '.txt': 'text' },
})
writeFileSync('dist/game.js', bundle.outputFiles[0].contents)
const html = readFileSync('public/index.html', 'utf8')
const standalone = html
  .replace(
    /<link rel="stylesheet" href="style\.css"\s*\/?\s*>/,
    () => '<style>' + readFileSync('public/style.css', 'utf8') + '</style>'
  )
  .replace(
    '<script src="game.js"></script>',
    () => '<script>' + bundle.outputFiles[0].text.replaceAll('</script', '<\\/script') + '</script>'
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
  standalone.includes('src="game.js"') ||
  !standalone.includes('data:font/woff2') ||
  !standalone.includes('data:audio/mpeg')
)
  throw new Error('Standalone asset embedding failed')
writeFileSync('Nightline.html', standalone)

// The public repository serves index.html next to the standalone game.
// The local server serves this same gallery at /showcase/index.html.
cpSync('gallery', 'dist/showcase/gallery', { recursive: true })
mkdirSync('dist/showcase/public/fonts', { recursive: true })
const gallery = readFileSync('index.html', 'utf8')
  .replaceAll('href="Nightline.html"', 'href="../index.html"')
  .replace('href="../index.html" download', 'href="Nightline.html" download')
  .replace('href="../index.html"\n            download', 'href="Nightline.html"\n            download')
writeFileSync('dist/showcase/index.html', gallery)
writeFileSync('dist/showcase/Nightline.html', standalone)
for (const font of ['speed', 'ui'])
  copyFileSync('public/fonts/' + font + '.woff2', 'dist/showcase/public/fonts/' + font + '.woff2')
