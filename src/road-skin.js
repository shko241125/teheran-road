import * as T from 'three'
import { joinParts } from './mesh-buffers.js'
import { vehicleParts } from './vehicle-parts.js'
import { byModel, vehicleFit } from './vehicle-fit.js'

// Match the existing traffic roles, leaving a cheap silhouette in the
// distance. Merge all parts of a nearby model into one instanced draw.
export const trafficModels = ['sedan', 'taxi', 'suv', 'van', 'patrol']
export function loadTrafficBody(batch, model) {
  const id = byModel[model],
    fit = vehicleFit[id]
  batch.loading = true
  return vehicleParts(id)
    .then(({ parts, wheels }) => {
      const list = []
      function append(key, source, pivot) {
        const g = source.clone(),
          pos = g.attributes.position
        if (pivot) {
          if (pivot.mirror) g.rotateY(Math.PI)
          g.translate(...pivot.p)
        }
        const code =
          {
            paint: 11,
            glass: 12,
            metal: 3,
            wheel: 3,
            headlight: 4,
            tail_light: 5,
            indicator: 6,
            beacon_left: 8,
            beacon_right: 8,
          }[key] || 0
        const colors = g.attributes.color
        const surface = new Float32Array(pos.count * 4)
        const hub = new Float32Array(pos.count * 3)
        for (let i = 0; i < pos.count; i++) {
          for (let k = 0; k < 3; k++) surface[i * 4 + k] = Math.pow(colors.array[i * 3 + k], 1 / 2.2)
          surface[i * 4 + 3] = code === 6 && pos.getX(i) > 0 ? 7 : code
          if (pivot) hub.set(pivot.p, 3 * i)
        }
        g.deleteAttribute('color')
        g.setAttribute('surface', new T.BufferAttribute(surface, 4))
        g.setAttribute('wheelZ', new T.BufferAttribute(hub, 3))
        list.push(g)
      }
      for (const [key, source] of Object.entries(parts)) {
        if (
          key === 'caliper' ||
          key === 'mirrors' ||
          key === 'wheel' ||
          key === 'interior' ||
          key === 'steering'
        )
          continue
        append(key, source)
      }
      for (const wheel of wheels) append('wheel', parts.wheel, wheel)
      const geometry = joinParts(list)
      geometry.setAttribute('report', batch.signal)
      geometry.setAttribute('rotationAtWheel', batch.rotation)
      const old = batch.mesh.geometry
      batch.mesh.geometry = geometry
      batch.mesh.userData.model = model
      batch.fit = fit
      old.dispose()
    })
    .catch(() => {
      batch.retryAt = performance.now() + 30000
      batch.loading = false
    })
}
