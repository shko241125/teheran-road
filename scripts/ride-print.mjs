import qrcode from 'qrcode-generator'
import jsQR from 'jsqr'
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import assert from 'node:assert/strict'
import { fleet } from '../src/vehicles.js'
import { rideNames } from '../src/ride.js'
import { printPass } from './ride-paper.mjs'

export const publicDrive = 'https://shko241125.github.io/teheran-road/play/'
export const weatherNames = { sunset: '노을', shower: '소나기' }

export function getPass(id, paint, sky, lite) {
  const name = rideNames[id],
    car = fleet[id]
  const [color, hex] = car.colors[paint]
  const key = name + '-' + sky + '-' + paint
  const tag = key + (lite ? '-lite' : '')
  const weather = weatherNames[sky]
  const url =
    publicDrive + '?ride=' + name + '&paint=' + paint + '&weather=' + sky + (lite ? '&lite=1' : '')
  const number = (10 * id + paint * 2 + Number(sky === 'shower')) * 2 + Number(lite) + 1
  return {
    id,
    paint,
    name,
    car: car.name,
    color,
    hex: '#' + hex.toString(16).padStart(6, '0'),
    key,
    tag,
    number,
    weather,
    sky,
    lite,
    url,
  }
}

function modules(url) {
  const code = qrcode(0, 'Q')
  code.addData(url)
  code.make()
  const n = code.getModuleCount()
  return Array.from({ length: n }, (_, row) =>
    Array.from({ length: n }, (_, col) => Number(code.isDark(row, col))).join('')
  )
}

export async function ridePrint({ browser, checks }) {
  const preview = process.argv.includes('--sketch')
  const base = 'gallery/v35'
  mkdirSync(base + '/passes', { recursive: true })
  const p = await browser.newPage()
  const book = []
  try {
    await p.setContent('<!DOCTYPE html><meta charset="utf-8"><title>219</title>')
    for (const [name, file] of [
      ['ui', 'ui'],
      ['speed', 'speed'],
    ]) {
      const contents = readFileSync('public/fonts/' + file + '.woff2').toString('base64')
      await p.evaluate(
        async ({ contents, name }) => {
          const f = new FontFace(
            name,
            'url(data:font/woff2;base64,' + contents + ')',
            name === 'ui' ? { weight: '100 900' } : {}
          )
          await f.load()
          document.fonts.add(f)
        },
        { contents, name }
      )
    }
    for (const id of fleet.keys())
      for (const paint of fleet[id].colors.keys())
        for (const sky of Object.keys(weatherNames))
          for (const lite of [false, true]) {
            const pass = getPass(id, paint, sky, lite)
            if (preview && ![1, 18, 28, 44].includes(pass.number)) continue
            const img = readFileSync('docs/screens/card35-' + pass.key + '.jpg').toString('base64')
            const { jpg, scan, size } = await p.evaluate(printPass, {
              img,
              pass,
              modules: modules(pass.url),
            })
            const bitmap = new Uint8ClampedArray(Buffer.from(scan, 'base64'))
            const found = jsQR(bitmap, size, size, { inversionAttempts: 'dontInvert' })
            assert.equal(found?.data, pass.url)
            const bytes = Buffer.from(jpg, 'base64')
            writeFileSync(base + '/passes/' + pass.tag + '.jpg', bytes)
            book.push({ ...pass, size, bytes: bytes.length, decoded: found.data })
          }
  } finally {
    await p.close()
  }
  console.log(
    book.length,
    'passes',
    book.reduce((s, v) => s + v.bytes, 0)
  )
  if (!preview) {
    assert.equal(new Set(book.map((v) => v.tag)).size, 60)
    assert.equal(new Set(book.map((v) => v.url)).size, 60)
    writeFileSync('docs/simulation/print35.json', JSON.stringify(book, null, 2) + '\n')
    const inventory = fleet.map(({ name, summary, colors }, i) => ({
      id: rideNames[i],
      name,
      summary,
      colors: colors.map(([label, hex]) => [label, '#' + hex.toString(16).padStart(6, '0')]),
    }))
    writeFileSync(
      base + '/fleet.js',
      '// Generated from src/vehicles.js by scripts/ride-print.mjs\nconst rides=' +
        JSON.stringify(inventory, null, 2) +
        '\n'
    )
  }
  checks.push('Decoded each QR from its final compressed custom invitation image')
}
