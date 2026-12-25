import * as T from 'three'

// One locally typeset sheet. The building number is real, the lettering,
// route diagram, lift names and fish graphic all belong to the game.
// Keep canvas font resolution off the frame that uploads the atlas.
// Finish every stroke before the texture is assigned to a single mesh.
function* paint(c) {
  const sea = '#78e6dc',
    amber = '#ffcd86',
    white = '#fbf2d5'
  c.fillStyle = '#10242e'
  c.fillRect(0, 0, 1024, 512)
  function line(x, y, x1, y1, col, w = 2) {
    c.lineWidth = w
    c.strokeStyle = col
    c.beginPath()
    c.moveTo(x, y)
    c.lineTo(x1, y1)
    c.stroke()
  }
  function text(value, x, y, pt, color = white, weight = 700) {
    c.font = weight + ' ' + pt + 'px "Pretendard Variable", Arial, "Apple SD Gothic Neo", sans-serif'
    c.textBaseline = 'middle'
    c.textAlign = 'center'
    c.fillStyle = color
    c.fillText(value, x, y)
  }
  function dot(x, y, r, color) {
    c.fillStyle = color
    c.beginPath()
    c.arc(x, y, r, 0, Math.PI * 2)
    c.fill()
  }
  text('440', 138, 41, 52, amber, 850)
  text('테헤란로', 286, 40, 38)
  line(405, 19, 405, 60, sea)
  yield 'street number'
  text('유 리 홀', 547, 41, 48)
  text('GLASS    HALL', 818, 42, 31, sea, 600)
  yield 'entrance name'
  for (let s = 0; s < 2; s++) {
    const x = s * 512
    line(x + 18, 92, x + 494, 92, amber, 4)
    text(s ? 'EAST' : 'WEST', x + 103, 147, 46)
    text(s ? '동관' : '서관', x + 232, 147, 39, sea)
    line(x + 314, 127, x + 314, 167, '#82a2ac')
    text(s ? '02' : '01', x + 399, 147, 55, amber)
  }
  yield 'lift panels'
  const g = c.createLinearGradient(0, 210, 621, 503)
  g.addColorStop(0, '#0a2230')
  g.addColorStop(0.67, '#165469')
  g.addColorStop(1, '#287f86')
  c.fillStyle = g
  c.fillRect(0, 204, 640, 308)
  for (let i = 0; i < 32; i++) {
    c.beginPath()
    c.moveTo(213, 213 + i * 4)
    c.bezierCurveTo(392, 360 + i * 4, 441, 246 + i * 7, 632, 215 + i * 4)
    c.strokeStyle = 'rgba(178,252,226,.33)'
    c.lineWidth = i % 6 === 0 ? 2 : 1
    c.stroke()
  }
  yield 'waves'
  text('유리홀', 131, 288, 62, white, 800)
  text('MIDNIGHT     LINE', 130, 339, 17, amber)
  line(53, 406, 584, 406, sea, 5)
  ;['역삼', '선릉', '삼성'].forEach((v, i) => {
    const x = 90 + 225 * i
    dot(x, 406, 13, white)
    dot(x, 406, 6, '#142a37')
    text(v, x, 451, 29)
  })
  dot(414, 406, 15, amber)
  dot(414, 406, 8, '#142a37')
  text('440', 414, 373, 25, amber)
  for (let j = 0; j < 2; j++) {
    yield j ? 'east sign' : 'line diagram'
    const x = 741 + j * 192
    line(x - 74, 224, x + 74, 224, sea, 5)
    text(j ? '1F' : '440', x, 280, j ? 79 : 73, amber, 800)
    text(j ? '유리홀' : '테헤란로', x, 349, 33, white)
    text(j ? 'GLASS HALL' : 'TEHERAN-RO', x, 386, 20, sea)
    line(x - 73, 413, x + 73, 413, '#36535c')
    const a = j ? -1 : 1
    line(x - 30, 456, x + 30, 456, white, 5)
    for (const dir of [-1, 1]) line(x + 10 * a, 456 + dir * 20, x + 30 * a, 456, white, 5)
  }
}

export function* signs(outer, inside, renderer) {
  // This small canvas is read once by WebGL and never displayed as a
  // composited layer. Prefer CPU backing to avoid synchronising the road
  // render with another GPU canvas when the letters first enter view.
  const atlas = document.createElement('canvas')
  atlas.width = 1024
  atlas.height = 512
  yield* paint(atlas.getContext('2d', { willReadFrequently: true }))
  yield 'west sign'
  const map = new T.CanvasTexture(atlas)
  map.colorSpace = T.SRGBColorSpace
  map.anisotropy = 4
  renderer.initTexture(map)
  yield 'atlas'
  const mat = new T.MeshBasicMaterial({ map })
  function group(parent, place) {
    const points = [],
      uv = [],
      indices = []
    function panel(x, y, z, w, h, left, top, W, H, back = false) {
      const id = points.length / 3
      for (const [u, v] of [
        [0, 0],
        [1, 0],
        [1, 1],
        [0, 1],
      ]) {
        points.push(x + (u - 0.5) * w * (back ? 1 : -1), y + (v - 0.5) * h, z)
        uv.push((left + 2 + u * (W - 4)) / 1024, 1 - (top + 2 + (1 - v) * (H - 4)) / 512)
      }
      indices.push(id, id + 1, id + 2, id, id + 2, id + 3)
    }
    place(panel)
    const geo = new T.BufferGeometry()
    geo.setAttribute('position', new T.Float32BufferAttribute(points, 3))
    geo.setAttribute('uv', new T.Float32BufferAttribute(uv, 2))
    geo.setIndex(indices)
    const m = new T.Mesh(geo, mat)
    m.name = '440 • hall lettering'
    parent.add(m)
  }
  group(outer, (b) => {
    b(0, 3.98, -0.302, 5.6, 0.364, 0, 0, 1024, 80)
    b(0, 3.98, 0.149, 5.6, 0.364, 0, 0, 1024, 80, true)
    for (const sign of [-1, 1]) {
      b(4.57 * sign, 1.702, -0.236, 1.11, 1.89, sign > 0 ? 650 : 842, 206, 182, 301)
      b(4.57 * sign, 1.702, -0.113, 1.11, 1.89, sign > 0 ? 842 : 650, 206, 182, 301, true)
    }
  })
  group(inside, (b) => {
    b(0, 1.855, 27.052, 5.77, 2.69, 0, 205, 640, 305)
    for (const sign of [-1, 1]) b(sign * 7.31, 3.029, 27.031, 2.03, 0.453, sign < 0 ? 0 : 512, 81, 512, 121)
  })
}
