import * as T from 'three'
import { center, crossings } from './world.js'
import { crossLanes } from './junctions.js'
import { haloTexture } from './city.js'
const inactive = new T.Color(0x27243b)
const hues = [0x5affb1, 0xffbd39, 0xff344e].map((c) => new T.Color(c))

// One draw for all signal lenses, one for soft illumination. Dark backs face
// the other approach so opposing signals cannot be read backwards.
export function trafficLights(scene) {
  const lights = []
  for (const [i, k] of crossings.entries()) {
    const span = k === 2528 ? 39 : 19
    for (let s of [-1, 1]) {
      const z = k + s * span,
        x = center(z)
      for (const dx of [3.98, 14.69]) {
        lights.push({
          x: x + s * dx,
          z: z + s * 0.264,
          y: 6.475,
          yaw: s > 0 ? 0 : Math.PI,
          id: i,
          road: 'main',
          n: 4,
        })
      }
      const lane = crossLanes[i][s === 1 ? 0 : 1]
      lights.push({
        x: lane.x0 - s * 17.457,
        z: lane.at(-17.457),
        y: 5.67,
        yaw: (-s * Math.PI) / 2,
        id: i,
        road: 'side',
        n: 3,
      })
    }
  }
  const disk = new T.CylinderGeometry(0.208, 0.208, 0.068, 12).rotateX(Math.PI / 2)
  const bulbs = new T.InstancedMesh(disk, new T.MeshBasicMaterial(), lights.length * 4)
  const bloom = new T.InstancedMesh(
    new T.PlaneGeometry(2.18, 2.18),
    new T.MeshBasicMaterial({
      map: haloTexture(),
      transparent: true,
      depthWrite: false,
      blending: T.AdditiveBlending,
      opacity: 0.83,
    }),
    lights.length
  )
  scene.add(bulbs, bloom)
  bulbs.frustumCulled = bloom.frustumCulled = false
  const dummy = new T.Object3D()
  return (x, z, traffic, quality) => {
    let count = 0,
      n = 0
    for (let link of lights) {
      if (Math.abs(z - link.z) > (quality ? 298 : 184) || Math.abs(x - link.x) > 304) continue
      const phase = traffic.items[link.id][link.road]
      const sx = Math.sin(link.yaw),
        cz = Math.cos(link.yaw)
      const which = phase === 2 ? 0 : phase === 1 ? 1 : link.n - 1
      for (let i = 0; i < link.n; i++) {
        const offset = (i - (link.n - 1) / 2) * 0.579
        dummy.rotation.y = link.yaw
        dummy.position.set(link.x + offset * cz, link.y, link.z - offset * sx)
        dummy.updateMatrix()
        bulbs.setMatrixAt(count, dummy.matrix)
        bulbs.setColorAt(count++, i === which ? hues[phase] : inactive)
        if (i === which) {
          dummy.position.x += sx * 0.051
          dummy.position.z += cz * 0.051
          dummy.updateMatrix()
          bloom.setMatrixAt(n, dummy.matrix)
          bloom.setColorAt(n++, hues[phase])
        }
      }
    }
    bulbs.count = count
    bloom.count = n
    for (const m of [bulbs, bloom]) {
      m.visible = !!m.count
      m.instanceMatrix.needsUpdate = true
      if (m.instanceColor) m.instanceColor.needsUpdate = true
    }
  }
}
