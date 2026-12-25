import qrcode from 'qrcode-generator'
import { PNG } from 'pngjs'
import { readFileSync, writeFileSync } from 'node:fs'
import assert from 'node:assert/strict'
import jsQR from 'jsqr'

// Offline generator. The website only serves an ordinary PNG file.
const expected = 'https://shko241125.github.io/teheran-road/play/'
const html = readFileSync('public/index.html', 'utf8')
assert.equal(html.match(/property="og:url" content="([^"]+)"/)?.[1], expected)
const code = qrcode(0, 'Q')
code.addData(expected)
code.make()
const n = code.getModuleCount()
const quiet = 4
const scale = 12,
  width = (n + 2 * quiet) * scale
const image = new PNG({ width, height: width })
image.data.fill(255)
for (let row = 0; row < n; row++)
  for (let col = 0; col < n; col++) {
    if (!code.isDark(row, col)) continue
    for (let y = 0; y < scale; y++)
      for (let x = 0; x < scale; x++) {
        const i = 4 * ((scale * (row + quiet) + y) * width + scale * (col + quiet) + x)
        image.data.set([10, 18, 30], i)
      }
  }
const bytes = PNG.sync.write(image, { colorType: 2, deflateLevel: 9 })
const pixels = PNG.sync.read(bytes)
assert.equal(jsQR(pixels.data, width, width)?.data, expected)
writeFileSync('gallery/play-qr.png', bytes)
console.log('Invitation QR', width, bytes.length, expected)
