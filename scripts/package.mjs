import { makeStudio } from './studio-build.mjs'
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
  'studio',
  'tests',
  'data',
  'dist',
  'package.json',
  'package-lock.json',
  '.prettierrc',
  '.gitignore',
]
const models = ['models/Haesol-Ascent.glb', 'models/Seolho-S.glb', 'models/Haetae-GT.glb']
const modelRelease = (await makeStudio())
  ? [
      [
        'Nightline-models.zip',
        [
          ...models,
          'models/Studio.html',
          'docs/STUDIO.md',
          'docs/simulation/studio14.json',
          'docs/screens/studio-web-size.jpg',
          'docs/screens/studio-web-face.jpg',
          'docs/screens/studio-web-backlight.jpg',
          'docs/screens/studio-offline-heights.jpg',
          'docs/ASCENT.md',
          'docs/SEOLHO.md',
          'data/model-proportions.json',
          'docs/simulation/ascent-asset.json',
          'docs/simulation/seolho-asset.json',
          'docs/screens/coupe-asset.jpg',
          'docs/HAETAE.md',
          'docs/screens/gt19-asset.jpg',
          'docs/simulation/haetae-asset.json',
          'docs/screens/climb-asset-face.jpg',
        ],
        '.',
      ],
    ]
  : []
for (const [name, files, dir] of [
  ...modelRelease,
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
