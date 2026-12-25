import QR from 'qrcode-generator'
import { readFileSync, writeFileSync } from 'node:fs'
import assert from 'node:assert/strict'
const base = readFileSync('public/index.html', 'utf8').match(/property="og:url" content="([^"]+)"/)[1]
assert.equal(base, 'https://shko241125.github.io/teheran-road/play/')
const code = QR(0, 'Q')
const address = base + '?mission=summer'
code.addData(address)
code.make()
const n = code.getModuleCount()
const rows = Array.from({ length: n }, (_, y) =>
  Array.from({ length: n }, (_, x) => Number(code.isDark(y, x))).join('')
)
writeFileSync('src/summer-qr.json', JSON.stringify({ address, rows }, null, 2) + '\n')
console.log(address, n)
