import assert from 'node:assert/strict'
import { once } from 'node:events'
import { writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { createFileServer } from './http.mjs'

// Compare byte representations of live WebGL inputs. Web Crypto is used only
// as a compact content identifier, with all model data kept on localhost.
export async function tailorQA({ browser, checks }) {
  const root = fileURLToPath(new URL('../', import.meta.url))
  const prior = process.argv.find((a) => /^--prior\d\d$/.test(a))?.slice(7)
  const tag = process.argv.find((v) => /^--tag=[\w-]+$/.test(v))?.slice(6) ?? 'tailor33'
  const results = []
  for (const version of prior ? [prior, 'current'] : ['current']) {
    const server = createFileServer(
      root + (version === 'current' ? '' : '.tools/prior' + version + '/') + 'play'
    )
    server.listen(0, '127.0.0.1')
    await once(server, 'listening')
    const p = await browser.newPage({ viewport: { width: 960, height: 700 } })
    const errors = []
    p.on('pageerror', (err) => errors.push(err.message.slice(0, 180)))
    try {
      await p.goto('http://127.0.0.1:' + server.address().port + '/?qa&studio=radio')
      await p.waitForFunction(() => !!window.nightline?.garage?.inspecting)
      const guide = await p.evaluate(async () => {
        const marks = []
        const id = async (a) => {
          const bytes = await crypto.subtle.digest('SHA-256', a)
          return Array.from(new Uint8Array(bytes), (c) => c.toString(16).padStart(2, '0')).join('')
        }
        for (const climb of [false, true]) {
          const actor = nightline.kit.current.runner(climb)
          actor.root.visible = true
          for (const street of [false, true]) {
            actor.street(nightline.camera, 844, street)
            const seen = new Set(),
              flat = []
            let meshes = 0,
              vertices = 0,
              triangles = 0
            actor.root.traverse((obj) => {
              if (!obj.isMesh || seen.has(obj.geometry)) return
              const g = obj.geometry
              seen.add(g)
              meshes++
              vertices += g.attributes.position.count
              triangles += (g.index ?? g.attributes.position).count / 3
              const add = (name, a) => {
                flat.push({ name: meshes + '/' + name, values: a.array })
              }
              if (g.index) add('index', g.index)
              for (const k of Object.keys(g.attributes).sort()) add(k, g.attributes[k])
              for (const [key, poses] of Object.entries(g.morphAttributes))
                poses.forEach((p, i) => add(key + '-' + i, p))
            })
            const blocks = await Promise.all(
              flat.map(async ({ name, values }) => [
                name,
                values.constructor.name,
                values.byteLength,
                await id(values),
              ])
            )
            const fingerprint = await id(new TextEncoder().encode(JSON.stringify(blocks)))
            marks.push({
              climb,
              street,
              meshes,
              vertices,
              triangles,
              buffers: blocks.length,
              bytes: blocks.reduce((sum, q) => sum + q[2], 0),
              fingerprint,
              blocks,
            })
          }
        }
        return marks
      })
      const rows = guide.map(({ blocks, ...r }, i) => {
        const previous = results[0]?.raw[i].blocks ?? blocks
        const discrepancies = blocks
          .filter((b, j) => JSON.stringify(b) !== JSON.stringify(previous[j]))
          .map((b) => b[0])
        console.log(
          version,
          r.climb,
          r.street,
          r.vertices,
          r.bytes,
          r.buffers,
          discrepancies.length,
          discrepancies.slice(0, 4)
        )
        return { ...r, discrepancies }
      })
      results.push({ version, rows, raw: guide })
      assert.deepEqual(errors, [])
    } finally {
      await p.close()
      server.close()
      server.closeAllConnections()
    }
  }
  const summary = results.map(({ version, rows }) => ({ version, rows }))
  writeFileSync('docs/simulation/' + tag + '.json', JSON.stringify(summary, null, 2) + '\n')
  if (prior) assert.deepEqual(summary[0].rows, summary[1].rows)
  checks.push('Face, brows, apparel, hair and both distances produce the same model buffers')
}
