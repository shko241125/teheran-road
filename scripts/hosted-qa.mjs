import { createFileServer } from './http.mjs'
import { writeFileSync, readFileSync } from 'node:fs'
import { once } from 'node:events'
import assert from 'node:assert/strict'
const prefix = '/teheran-road/play/'
const required = ['asphalt.jpg', 'cast.jpg', 'haesol-face.jpg', 'haesol-gear.jpg']
export async function hostedQA({ browser, checks }) {
  const live = process.argv.includes('--live')
  const file = live ? 'pages' : 'mounted'
  const server = live ? null : createFileServer('play', prefix)
  try {
    if (server) {
      server.listen(0, '127.0.0.1')
      await once(server, 'listening')
    }
    const url =
      (live ? 'https://shko241125.github.io' : 'http://127.0.0.1:' + server.address().port) + prefix
    const p = await browser.newPage({ viewport: { width: 1240, height: 824 } })
    const responses = [],
      errors = []
    p.on('pageerror', (err) => errors.push(err.message))
    p.on('response', (res) => {
      const path = new URL(res.url()).pathname
      if (res.status() >= 400) {
        console.log(res.status(), path)
        errors.push([path, res.status()])
      }
      if (path.endsWith('.jpg')) responses.push(res)
    })
    await p.goto(url + '?qa&studio=gear')
    await p.waitForFunction(
      () =>
        window.nightline?.garage?.inspecting?.sides?.length === 2 &&
        document.querySelector('#loading')?.hidden
    )
    await p.waitForFunction(
      () => performance.getEntriesByType('resource').filter((x) => x.name.includes('.jpg')).length >= 4,
      null,
      { timeout: 14500 }
    )
    assert.deepEqual(errors, [])
    await p.waitForFunction(() =>
      ['portraits', 'asphalt'].every((n) => performance.getEntriesByName(n).length)
    )
    const photos = []
    for (const response of responses) {
      const path = new URL(response.url()).pathname
      const name = path.split('/').at(-1)
      assert.ok(required.includes(name))
      assert.equal(path, prefix + 'media/' + name)
      const bytes = await response.body()
      assert.ok(bytes.equals(readFileSync('src/' + name)))
      photos.push({ name, bytes: bytes.length, status: response.status(), path })
    }
    assert.deepEqual(photos.map((v) => v.name).sort(), required)
    const imageMaps = () =>
      p.evaluate(() => {
        const result = {}
        nightline.garage.inspecting.root.traverse((node) => {
          const image = node.material?.map?.image
          if (image?.naturalWidth && image?.src) {
            const file = new URL(image.src).pathname.split('/').at(-1)
            result[file] = [image.naturalWidth, image.naturalHeight]
          }
        })
        return result
      })
    await p.waitForTimeout(380)
    const decoded = await imageMaps()
    assert.ok(decoded['haesol-face.jpg'] && decoded['haesol-gear.jpg'], JSON.stringify(decoded))
    await p.locator('#frameRack button').nth(3).click()
    await p.waitForTimeout(450)
    await p.screenshot({ path: '.tools/' + file + '-face.jpg', quality: 95 })
    const runtime = await p.locator('#runtime').getAttribute('src')
    assert.equal(
      runtime,
      readFileSync('play/index.html', 'utf8').match(/id="runtime"[^>]*src="([^"]+)"/)[1]
    )
    const out = { file, prefix, photos, decoded, runtime, errors }
    await p.close()
    assert.deepEqual(errors, [])
    writeFileSync('docs/simulation/' + file + '-media.json', JSON.stringify(out, null, 2) + '\n')
    console.log(
      file,
      photos.map((f) => [f.name, f.bytes]),
      decoded
    )
    checks.push(
      'All four texture responses match their originals at the repository subpath and both maps decode on Haesol'
    )
  } finally {
    server?.close()
    server?.closeAllConnections()
  }
}
