import { execFileSync } from 'node:child_process'
import { mkdirSync, renameSync, mkdtempSync } from 'node:fs'
import { resolve } from 'node:path'
mkdirSync('.tools', { recursive: true })
const temp = mkdtempSync('.tools/release-')
const paths = [
  'README.md',
  'Nightline.html',
  'index.html',
  'play',
  'gallery',
  '.nojekyll',
  'docs',
  'src',
  'sim',
  'public',
  'scripts',
  'tests',
  'data',
  'dist',
  'package.json',
  'package-lock.json',
  '.prettierrc',
  '.gitignore',
]
for (const [name, files, dir] of [
  ['Nightline-source.zip', paths, '.'],
  ['Nightline-web.zip', ['.'], 'dist'],
  ['Nightline-play.zip', ['.'], 'play'],
]) {
  const file = resolve(temp, name)
  execFileSync('zip', ['-q', '-r', file, ...files, '-x', '*.DS_Store', 'docs/REVIEWS.md'], { cwd: dir })
  execFileSync('unzip', ['-tq', file])
  renameSync(file, name)
  console.log('Verified ' + name)
}
