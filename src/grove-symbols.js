import * as T from 'three'
import { canvasTexture } from './surface.js'
import { stamps, goal } from './grove-story.js'
import { axis, toe, top, end, beds, pools, kiosks } from './grove-plan.js'

export function lettering(group) {
  const faces = []
  const labels = [
    '서관     W E S T     2 3 1',
    '동관     E A S T     2 3 1',
    '정각     O’CLOCK',
    '시집   ·   여운서가',
    '잎과 잔     T E A',
    '이층  ·  별 우체국',
    '물시계 정원   02  19',
    '테라스    ↑   2 F',
  ]
  const tex = canvasTexture(1024, 1024, (c) => {
    c.fillStyle = '#ffe9c3'
    c.textAlign = 'center'
    c.textBaseline = 'middle'
    c.font = '600 69px "Apple SD Gothic Neo","Malgun Gothic",sans-serif'
    for (const [i, l] of labels.entries()) c.fillText(l, 512, i * 128 + 68, 982)
  })
  const sign = (x, y, z, w, h, a, row) => {
    const u = Math.cos(a),
      v = -Math.sin(a)
    for (const [m, n] of [
      [0, 0],
      [1, 0],
      [1, 1],
      [0, 0],
      [1, 1],
      [0, 1],
    ])
      faces.push(
        x + (m - 0.5) * w * u,
        y + (n - 0.5) * h,
        z + (m - 0.5) * w * v,
        m,
        1 - (row + 1 - 0.982 * n - 0.009) * 0.125
      )
  }
  sign.end = () => {
    const data = new T.InterleavedBuffer(new Float32Array(faces), 5)
    const geo = new T.BufferGeometry()
    geo.setAttribute('position', new T.InterleavedBufferAttribute(data, 3, 0))
    geo.setAttribute('uv', new T.InterleavedBufferAttribute(data, 2, 3))
    const mesh = new T.Mesh(
      geo,
      new T.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false })
    )
    mesh.name = 'Field • brass lettering'
    group.add(mesh)
  }
  return sign
}

function draw(c, g) {
  for (const [items, color] of [
    [beds, '#4a7f61'],
    [pools, '#228fa4'],
    [kiosks, '#9e7450'],
  ]) {
    c.fillStyle = color
    for (const [x, z, w, d] of items) c.fillRect(x - w / 2, z - d / 2, w, d)
  }
  c.fillStyle = '#d9dfc9'
  c.fillRect(toe, axis - 4.5, end - toe, 9)
  c.fillStyle = '#846337'
  for (let i = 0; i < 3; i++)
    for (let j = 0; j < 5; j++) c.fillRect(toe + i * 7.66 + j * 1.16, axis - 4, 0.474, 8)
  c.fillStyle = '#ffcf72'
  c.beginPath()
  c.arc(75.1, 544.4, 2.32, 0, Math.PI * 2)
  c.fill()
  if (g?.grove && !g.pin && !g.guide) {
    const target = goal(g)
    c.strokeStyle = '#1e2533'
    c.lineWidth = 0.66
    for (const [i, [x, z]] of stamps.entries()) {
      const lit = g.grove.bits & (1 << i)
      c.beginPath()
      c.arc(x, z, target === i ? 2.28 : lit ? 1.21 : 1.78, 0, Math.PI * 2)
      c.fillStyle = lit ? '#69eee8' : '#ffcc70'
      c.fill()
      c.stroke()
      if (i === target) {
        c.beginPath()
        c.arc(x, z, 3.12, 0, Math.PI * 2)
        c.strokeStyle = '#fff7ca'
        c.stroke()
        c.strokeStyle = '#1e2533'
      }
    }
  }
  c.fillStyle = g?.grove?.bits === 7 ? '#6cfff6' : '#fff4dd'
  c.beginPath()
  c.moveTo(top + 14, axis)
  c.lineTo(top + 10, axis - 2.5)
  c.lineTo(top + 10, axis + 2.5)
  c.fill()
}
export function groveMap(x, z) {
  if (z < 443 || z > 577 || x < 38 || x > 156) return null
  const q = Math.min(1, (x - 38) / 17, (156 - x) / 23, (577 - z) / 17, (z - 443) / 17)
  return { zoom: 1.45 + 1.47 * q * q * (3 - 2 * q), draw }
}
