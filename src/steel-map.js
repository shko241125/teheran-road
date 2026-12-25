import {
  hallPoint,
  hallSpace,
  shear,
  innerWidth,
  deskZ,
  tankX,
  tankZ,
  tankRadius,
  entryHalf,
  seats,
  pots,
  columns,
  planters,
  atriumYaw,
} from './steel-plan.js'
const origin = hallPoint(0, 0)
function draw(c) {
  c.save()
  c.translate(...origin)
  c.rotate(-atriumYaw)
  c.lineJoin = 'round'
  c.lineCap = 'round'
  c.fillStyle = '#638a79'
  for (const [x, z, w, l] of planters) c.fillRect(x - w / 2, z - l / 2, w, l)
  c.fillStyle = '#b4becb'
  for (const x of columns) c.fillRect(x - 0.47, -4.08, 0.94, 0.94)
  c.fillStyle = '#203d52'
  c.strokeStyle = '#99bac8'
  c.lineWidth = 0.51
  c.beginPath()
  c.moveTo(-entryHalf, 0)
  c.lineTo(-innerWidth, 0)
  c.lineTo(-innerWidth - deskZ * shear, deskZ)
  c.lineTo(innerWidth - deskZ * shear, deskZ)
  c.lineTo(innerWidth, 0)
  c.lineTo(entryHalf, 0)
  c.fill()
  c.stroke()
  c.beginPath()
  c.moveTo(-entryHalf, 0)
  c.lineTo(entryHalf, 0)
  c.strokeStyle = '#f9dc96'
  c.lineWidth = 0.81
  c.stroke()
  c.fillStyle = '#c89876'
  for (const [x, z, w, l] of seats) c.fillRect(x - z * shear - w / 2, z - l / 2, w, l)
  c.fillStyle = '#75a785'
  for (const [x, z] of pots)
    for (const s of [-1, 1]) {
      c.beginPath()
      c.arc(s * x - z * shear, z, 0.71, 0, Math.PI * 2)
      c.fill()
    }
  c.fillStyle = '#00b4c8'
  c.strokeStyle = '#9cffff'
  c.lineWidth = 0.42
  c.beginPath()
  c.arc(tankX, tankZ, tankRadius, 0, Math.PI * 2)
  c.fill()
  c.stroke()
  c.restore()
}
export function hallMap(x, z) {
  if (z < 1786 || z > 1864 || x < -15 || x > 50) return null
  const [u, d] = hallSpace(x, z)
  const q = Math.min(1, (34 - Math.abs(u + Math.max(0, d) * shear)) / 20, (d + 28) / 16)
  if (q <= 0 || d > deskZ) return null
  return { zoom: 1.45 + 5.45 * q * q * (3 - 2 * q), draw }
}
