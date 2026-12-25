import { previousRelease } from './pin-stages.mjs'
import { existsSync } from 'node:fs'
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
          'docs/GAZE.md',
          'gallery/v38',
          'docs/screens/gaze38-asset.jpg',
          'docs/simulation/gaze38.json',
          'docs/simulation/figure38.json',
          'docs/simulation/ascent38-asset.json',
          'docs/simulation/studio38.json',
          'docs/simulation/face38.json',
          'docs/simulation/before38.json',
          'docs/simulation/gaze-geometry38.json',
          'docs/DIALOGUE.md',
          'docs/screens/studio-web-reply.jpg',
          'docs/screens/radio32-asset.jpg',
          'docs/simulation/studio32.json',
          'docs/simulation/fibres32.json',
          'docs/simulation/receiver31.json',
          'docs/simulation/receiver32.json',
          'docs/simulation/radio32.json',
          'docs/simulation/voices32.json',
          'gallery/v32',
          'gallery/v33',
          'docs/HELM.md',
          'docs/screens/studio-web-gt-steering.jpg',
          'docs/screens/studio-offline-steering.jpg',
          'docs/screens/helm33-gt-asset.jpg',
          'docs/screens/helm33-s-asset.jpg',
          'docs/simulation/haetae33-asset.json',
          'docs/simulation/seolho33-asset.json',
          'docs/simulation/studio33.json',
          'docs/simulation/contact33.json',
          'docs/simulation/cuff33.json',
          'docs/simulation/rim33.json',
          'docs/simulation/tailor33.json',
          'docs/simulation/helm33.json',
          'docs/simulation/boarding33.json',
          'docs/simulation/studio14.json',
          'docs/screens/studio-web-size.jpg',
          'docs/screens/studio-web-face.jpg',
          'docs/screens/studio-web-backlight.jpg',
          'docs/screens/studio-offline-heights.jpg',
          'docs/ASCENT.md',
          'docs/PORTRAIT.md',
          'docs/WORKWEAR.md',
          'docs/simulation/gear21.json',
          'docs/simulation/studio21.json',
          'docs/simulation/boots-suit21.json',
          'docs/simulation/boots-ascent21.json',
          'docs/simulation/tread21.json',
          'docs/simulation/suit21.json',
          'docs/simulation/rescue21.json',
          'docs/simulation/fabric20.json',
          'docs/simulation/fabric21.json',
          'docs/screens/gear21-web-sprint.jpg',
          'docs/screens/gear21-mobile-walk.jpg',
          'docs/screens/rescue21-knee.jpg',
          'docs/screens/suit21-boot.jpg',
          'docs/screens/suit21-pack.jpg',
          'docs/simulation/head20-geometry.json',
          'docs/simulation/ascent20-asset.json',
          'docs/simulation/studio20.json',
          'docs/screens/head20-day.jpg',
          'docs/screens/head20-crown.jpg',
          'docs/screens/head20-ties.jpg',
          'docs/screens/head20-mouth.jpg',
          'docs/screens/head20-closed.jpg',
          'docs/screens/head20-down.jpg',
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
  const skip = dir === 'play' ? Object.keys(previousRelease()).filter((n) => !existsSync('dist/' + n)) : []
  execFileSync('zip', ['-q', '-r', file, ...files, '-x', '*.DS_Store', 'docs/REVIEWS.md', ...skip], {
    cwd: dir,
  })
  execFileSync('unzip', ['-tq', file])
  renameSync(file, name)
  console.log('Verified ' + name)
}
