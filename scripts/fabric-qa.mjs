import fs from 'node:fs'
import { once } from 'node:events'
import { fileURLToPath } from 'node:url'
import { createFileServer } from './http.mjs'
import assert from 'node:assert/strict'
export async function fabricQA({ open, checks }) {
  const p = await open(1280, 950)
  if (process.argv.includes('--baseline')) {
    const server = createFileServer(fileURLToPath(new URL('../.tools/prior20/play', import.meta.url)))
    server.listen(0, '127.0.0.1')
    await once(server, 'listening')
    try {
      await p.goto('http://127.0.0.1:' + server.address().port + '/?qa')
      await p.waitForFunction(() => window.nightline && document.querySelector('#loading').hidden)
      await p.locator('#menu').click()
      await p.locator('#operatorBtn').click()
      await p.locator('#gearRack button').nth(1).click()
      await p.waitForFunction(() => {
        let ready = true
        nightline.garage.inspecting.root.traverse((m) => {
          if (m.material?.map && !m.material.map.image?.width) ready = false
        })
        return ready
      })
    } finally {
      server.close()
      server.closeAllConnections()
    }
  } else {
    await p.locator('#menu').click()
    await p.locator('#operatorBtn').click()
    await p.locator('#gearRack button').nth(1).click()
  }
  await p.waitForFunction(() => {
    let image
    nightline.garage.inspecting.root.traverse((m) => {
      if (m.geometry?.attributes?.panel) image = m.material.map.image
    })
    return image?.width > 0
  })
  const report = await p.evaluate(() => {
    const n = nightline.garage.inspecting
    const pieces = []
    n.root.traverse((m) => {
      if (m.geometry?.attributes?.panel) pieces.push(m)
    })
    const source = pieces[0].material.map.image,
      w = source.width,
      h = source.height
    const canvas = document.createElement('canvas')
    canvas.width = w
    canvas.height = h
    const ctx = canvas.getContext('2d', { willReadFrequently: true })
    ctx.drawImage(source, 0, 0)
    const px = ctx.getImageData(0, 0, w, h).data
    // Grey-blue background samples are outside the warm shell and the
    // dark trousers. Omit the pale safety bands and the face.
    const grey = (x, y) => {
      const k = ((y | 0) * w + (x | 0)) * 4,
        r = px[k],
        g = px[k + 1],
        b = px[k + 2]
      return b > 107 && b < 217 && g > 92 && b > r + 4 && b - r < 62 && b > g
    }
    // Keep metal hardware out of the background estimate. Only mark a
    // candidate as a spill if it connects to the edge of the original.
    const queue = new Uint32Array(w * h),
      exterior = new Uint8Array(w * h)
    let first = 0,
      last = 0
    function visit(i) {
      if (exterior[i] || !grey(i % w, Math.floor(i / w))) return
      exterior[i] = 1
      queue[last++] = i
    }
    for (let x = 0; x < w; x++) {
      visit(x)
      visit(w * (h - 1) + x)
    }
    for (let y = 0; y < h; y++) {
      visit(y * w)
      visit(y * w + w - 1)
    }
    while (first < last) {
      const q = queue[first++]
      if (q % w) visit(q - 1)
      if ((q + 1) % w) visit(q + 1)
      if (q >= w) visit(q - w)
      if (q + w < w * h) visit(q + w)
    }
    const rows = []
    for (const y of [
      249, 275, 298, 325, 338, 360, 383, 407, 433, 450, 470, 492, 516, 540, 562, 580, 595, 615, 653, 689,
      721, 762, 797, 835, 867, 891, 915, 946, 980, 1015, 1044, 1075, 1094, 1108,
    ]) {
      const runs = []
      let start
      for (let i = 0; i < w; i++) {
        if (!grey(i, y)) start ??= i
        else if (start !== undefined) {
          if (i - start > 13) runs.push([start, i - 1])
          start = undefined
        }
      }
      rows.push([y, ...runs])
    }
    let sampled = 0,
      spill = 0,
      candidates = 0
    const grouped = {},
      spots = {}
    for (const piece of pieces) {
      const {
        index,
        attributes: { uv, panel },
      } = piece.geometry
      for (let i = 0; i < index.count; i += 3) {
        let x = 0,
          y = 0,
          a = 0
        for (let j = 0; j < 3; j++) {
          const q = index.getX(i + j)
          x += (uv.getX(q) * w) / 3
          y += ((1 - uv.getY(q)) * h) / 3
          a += panel.getW(q) / 3
        }
        if (a < 0.48 || y < 257 || (y >= 320 && y < 375) || y > 1092) continue
        const group = (x < 620 ? 'front' : 'back') + '-' + Math.floor(y / 50) * 50
        const g = (grouped[group] ??= { sampled: 0, spill: 0 })
        g.sampled++
        sampled++
        if (grey(x, y)) candidates++
        if (exterior[Math.floor(y) * w + Math.floor(x)]) {
          g.spill++
          spill++
          const name = (x < 620 ? 'F' : 'B') + Math.floor(y / 25) * 25 + '-' + pieces.indexOf(piece)
          const row = (spots[name] ??= { low: 1e5, high: 0, count: 0 })
          row.low = Math.min(row.low, Math.round(x))
          row.high = Math.max(row.high, Math.round(x))
          row.count++
        }
      }
    }
    return { w, h, rows, sampled, candidates, edgePixels: last, spill, grouped, spots }
  })
  const before = process.argv.includes('--baseline')
  fs.writeFileSync(
    'docs/simulation/fabric' + (before ? '20' : '21') + '.json',
    JSON.stringify(report, null, 2) + '\n'
  )
  await p.close()
  console.log(report.sampled, report.candidates, report.spill, report.edgePixels)
  assert.ok(report.edgePixels > 400000)
  assert.ok(report.sampled > 5000)
  if (!before) assert.ok(report.spill / report.sampled < 0.005)
  checks.push('UV coverage at the centres of visible opaque garment triangles')
}
