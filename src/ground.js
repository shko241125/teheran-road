import * as T from 'three'
import { roads, center, parks } from './world.js'
const roadWidth = {
  primary: 16,
  primary_link: 8,
  secondary: 14,
  tertiary: 9,
  residential: 6.75,
  service: 4.6,
  trunk: 14,
  trunk_link: 6,
  footway: 2.4,
  pedestrian: 3.4,
  path: 1.6,
}
export { roadWidth }
// A single road coverage texture keeps side roads, the avenue and puddles on
// the same reflecting plane without overlapping, opaque road-width boxes.
export function coverage() {
  const canvas = document.createElement('canvas')
  canvas.width = 1024
  canvas.height = 4096
  const ctx = canvas.getContext('2d', { alpha: false })
  ctx.lineCap = ctx.lineJoin = 'round'
  ctx.translate(430, 500)
  function trace(points) {
    ctx.beginPath()
    for (const [x, z] of points) ctx.lineTo(x, z)
  }
  ctx.fillStyle = '#0000ff'
  for (const polygon of parks) {
    trace(polygon)
    ctx.fill()
  }
  for (const small of [true, false]) {
    for (const { p, t } of roads) {
      let width = roadWidth[t.highway]
      if (!width || width < 4 !== small) continue
      if (t.name === '테헤란로' && t.highway === 'primary') continue
      trace(p)
      ctx.lineWidth = width * (small ? 1 : 1.12)
      ctx.strokeStyle = small ? '#270000' : width >= 9 ? '#ff8a00' : '#ff1600'
      ctx.stroke()
    }
  }
  ctx.beginPath()
  for (let z = -400; z <= 3300; z += 8) ctx.lineTo(center(z), z)
  ctx.strokeStyle = '#ffff00'
  ctx.lineWidth = 34.5
  ctx.stroke()
  const texture = new T.CanvasTexture(canvas)
  texture.flipY = false
  texture.colorSpace = T.NoColorSpace
  texture.minFilter = T.LinearMipmapLinearFilter
  return texture
}
