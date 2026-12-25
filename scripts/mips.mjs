// Optional art-pipeline step. Production builds use the checked-in levels.
import { execFileSync } from 'node:child_process'
for (const [key, width] of [
  ['face', 256],
  ['gear', 160],
]) {
  execFileSync(
    'cwebp',
    [
      '-quiet',
      '-q',
      '80',
      '-m',
      '5',
      '-sharp_yuv',
      '-resize',
      String(width),
      '0',
      'src/haesol-' + key + '.jpg',
      '-o',
      'src/' + key + '-mip.webp',
    ],
    { stdio: 'inherit' }
  )
}
