import * as T from 'three'
import { mesh, box, oval } from './models.js'
import { canvasTexture } from './surface.js'
const { PI, sin, cos } = Math
const black = 0x080b10,
  brushed = 0x758196
export function lattice(group, width, height, y, z) {
  const bg = canvasTexture(640, 160, (ctx, w, h) => {
    ctx.fillStyle = '#080a0f'
    ctx.fillRect(0, 0, w, h)
    for (let j = -1; j < 9; j++)
      for (let k = -1; k <= 27; k++) {
        const cx = k * 25 + (j % 2) * 12.5,
          cy = 21 * j
        for (const [dy, tint] of [
          [0, '#393e48'],
          [2.4, '#141721'],
        ]) {
          ctx.beginPath()
          for (let l = 0; l < 6; l++) {
            const a = ((l + 0.5) * PI) / 3
            ctx.lineTo(cx + 13 * cos(a), cy + dy + 11.7 * sin(a))
          }
          ctx.closePath()
          ctx.strokeStyle = tint
          ctx.lineWidth = 3.2
          ctx.stroke()
        }
      }
  })
  const mat = new T.MeshBasicMaterial({ map: bg })
  const r = mesh(group, new T.PlaneGeometry(width, height), mat, 0, y, z)
  r.rotation.y = PI
}
export function plateTag(group, id, y, z, scale = 1) {
  const map = canvasTexture(640, 146, (c, w, h) => {
    const grad = c.createLinearGradient(0, 0, 0, h)
    grad.addColorStop(0, id ? '#8badbe' : '#caccc8')
    grad.addColorStop(0.29, id ? '#bce4f2' : '#f4f3e7')
    grad.addColorStop(1, id ? '#b6dce9' : '#e3e2de')
    c.fillStyle = grad
    c.fillRect(0, 0, w, h)
    c.fillStyle = '#1d426c'
    c.fillRect(0, 0, 38, h)
    c.fillStyle = '#dae9ee'
    c.font = 'bold 18px Arial'
    c.fillText('KR', 6, 124)
    c.fillStyle = '#121c2d'
    c.textAlign = 'center'
    c.font = '900 117px Arial, sans-serif'
    c.fillText(id ? '39모 0219' : '21가 0219', w * 0.526, 116, 548)
  })
  box(group, 0, y, z, 0.565 * scale, 0.151 * scale, 0.023, black, 0.01)
  const m = mesh(
    group,
    new T.PlaneGeometry(0.536 * scale, 0.124 * scale),
    new T.MeshBasicMaterial({ map }),
    0,
    y,
    z + Math.sign(z) * 0.013
  )
  if (z < 0) m.rotation.y = PI
  for (const sign of [-1, 1])
    oval(group, sign * 0.253 * scale, y, z + Math.sign(z) * 0.015, 0.005, 0.005, 0.003, brushed)
}
