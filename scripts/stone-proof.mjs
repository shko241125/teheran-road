// Render the same frame twice without advancing the simulation.
// The control mirror includes the hidden objects. The second pass sees
// the exact same road, rain and camera, with only the sampled image changed.
export async function mirrorProof(p) {
  return p.evaluate(
    () =>
      new Promise((resolve, reject) => {
        const n = nightline,
          r = n.renderer,
          original = r.render
        const bodies = [n.walker.root, n.vehicle.root, n.scene.getObjectByName('Clock • stair and water')]
        const uniform = n.scene.children.find((obj) => obj.material?.uniforms?.mirror)?.material.uniforms
          .mirror
        const gl = r.getContext()
        let twin,
          delta = [],
          before,
          after
        const read = () => {
          const data = new Uint8Array(gl.drawingBufferWidth * gl.drawingBufferHeight * 4)
          gl.readPixels(
            0,
            0,
            gl.drawingBufferWidth,
            gl.drawingBufferHeight,
            gl.RGBA,
            gl.UNSIGNED_BYTE,
            data
          )
          return data
        }
        if (!uniform) return reject(Error('Road absent'))
        r.render = function (scene, camera) {
          const current = r.getRenderTarget()
          if (current?.texture === uniform.value) {
            delta = bodies.filter((b) => !b.visible)
            const start = r.info.render.triangles
            original.call(r, scene, camera)
            after = r.info.render.triangles - start
            twin = current.clone()
            try {
              r.setRenderTarget(twin)
              for (const o of delta) o.visible = true
              const old = r.info.render.triangles
              original.call(r, scene, camera)
              before = r.info.render.triangles - old
            } finally {
              r.setRenderTarget(current)
              for (const o of delta) o.visible = false
            }
            return
          }
          if (current) return original.call(r, scene, camera)
          r.render = original
          if (!twin) {
            original.call(r, scene, camera)
            reject(Error('Expected a road reflection'))
            return
          }
          const saved = uniform.value
          try {
            original.call(r, scene, camera)
            const a = read(),
              samples = []
            original.call(r, scene, camera)
            const a2 = read()
            let repeat = 0,
              peak = 0
            uniform.value = twin.texture
            original.call(r, scene, camera)
            const b = read()
            let max = 0,
              different = 0,
              above = 0,
              sum = 0,
              total = 0
            for (let k = 0; k < a.length; k += 4) {
              const err = Math.max(
                Math.abs(a[k] - a2[k]),
                Math.abs(a[k + 1] - a2[k + 1]),
                Math.abs(a[k + 2] - a2[k + 2])
              )
              if (err) repeat++
              peak = Math.max(err, peak)
              const d = Math.max(
                Math.abs(a2[k] - b[k]),
                Math.abs(a2[k + 1] - b[k + 1]),
                Math.abs(a2[k + 2] - b[k + 2])
              )
              max = Math.max(max, d)
              if (d > 0) different++
              if (d > 2) above++
              if (d || err) {
                if (samples.length < 5) {
                  const x = (k / 4) % gl.drawingBufferWidth,
                    y = Math.floor(k / 4 / gl.drawingBufferWidth)
                  const pos = camera.position
                    .clone()
                    .set(
                      (2 * x + 1) / gl.drawingBufferWidth - 1,
                      (2 * y + 1) / gl.drawingBufferHeight - 1,
                      0.5
                    )
                    .unproject(camera)
                  const dir = pos.sub(camera.position)
                  pos.multiplyScalar(-camera.position.y / dir.y).add(camera.position)
                  samples.push([x, y, +pos.x.toFixed(2), +pos.z.toFixed(2), d, err])
                }
              }
              sum += d
              total++
            }
            resolve({
              mask: bodies.map((o) => delta.includes(o)),
              before,
              after,
              total,
              sum,
              max,
              different,
              above,
              samples,
              repeat,
              peak,
            })
          } catch (e) {
            reject(e)
          } finally {
            uniform.value = saved
            twin.dispose()
          }
        }
      })
  )
}
