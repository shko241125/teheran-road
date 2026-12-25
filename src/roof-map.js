// The map uses the rendered outline itself. Bounds and a centroid alone would
// also select courtyards and the empty parts of L-shaped footprints.
const usage = ['건물', '업무시설', '상업·근린시설', '공동주택', '주택', '숙박시설', '공공시설', '의료시설']
const source = {
  register: '서울시 건축물대장',
  osm: 'OpenStreetMap',
  levels: '층수로 추정',
  neighbors: '주변 건물로 추정',
  area: '면적으로 추정',
}
export const roofTint = (b) =>
  b.source === 'register' ? '#62e9ca' : b.source === 'osm' ? '#90baff' : '#ffbf73'
export const roofTitle = (b) => b.name || usage[b.use]
export function roofSummary(b) {
  const info = [roofTitle(b), Number(b.h.toFixed(2)) + ' m']
  if (b.levels) info.push('지상 ' + b.levels + '층')
  if (b.year) info.push(b.year + '년 사용승인')
  info.push('높이 ' + source[b.source])
  return info.join('  ·  ')
}
export function pickRoof(list, x, z, radius) {
  let result = null,
    limit = radius * radius,
    area = Infinity
  for (const b of list) {
    if (x < b.left - radius || x > b.right + radius || z < b.top - radius || z > b.bottom + radius) continue
    let inside = false,
      edge = Infinity
    for (let i = 0, j = b.p.length - 1; i < b.p.length; j = i++) {
      const [a, c] = b.p[j],
        [u, v] = b.p[i]
      const dx = u - a,
        dz = v - c
      if (v > z !== c > z && x < a + (dx * (z - c)) / dz) inside = !inside
      const t = Math.min(1, Math.max(0, ((x - a) * dx + (z - c) * dz) / (dx * dx + dz * dz || 1)))
      edge = Math.min(edge, (a + t * dx - x) ** 2 + (c + t * dz - z) ** 2)
    }
    const dist = inside ? 0 : edge
    if (dist < limit || (dist === limit && b.w * b.d < area)) {
      limit = dist
      result = b
      area = b.w * b.d
    }
  }
  return result
}
export function drawRoofs(c, list, x, z, k, chosen) {
  const rx = c.canvas.height / (2 * k),
    rz = c.canvas.width / (2 * k)
  c.save()
  c.lineJoin = 'round'
  const mark = (b, active) => {
    c.beginPath()
    for (const [u, v] of b.p) c.lineTo(u, v)
    c.closePath()
    c.fillStyle = roofTint(b) + (active ? '' : b.h > 70 ? 'b0' : b.h > 30 ? '8c' : '69')
    c.fill()
    c.strokeStyle = active ? '#fcffff' : '#121e32'
    c.lineWidth = (active ? 4 : 1.8) / k
    c.stroke()
  }
  for (const b of list) {
    if (b === chosen || b.right < x - rx || b.left > x + rx || b.bottom < z - rz || b.top > z + rz) continue
    mark(b, false)
  }
  if (chosen) mark(chosen, true)
  c.restore()
}
