import * as T from 'three'
// One original print sheet and one draw call for the whole square.
// Pixel coordinates are inside this local canvas, never an external ad.
export function squareSigns(group, canvasTexture) {
  const marks = {},
    surfaces = [
      { pts: [], uv: [] },
      { pts: [], uv: [] },
    ]
  const map = canvasTexture(1024, 1024, (c) => {
    function art(id, x, y, w, h, draw) {
      c.save()
      c.translate(x, y)
      c.beginPath()
      c.rect(0, 0, w, h)
      c.clip()
      draw(w, h)
      c.restore()
      marks[id] = [(x + 1) / 1024, 1 - (y + h - 1) / 1024, (x + w - 1) / 1024, 1 - (y + 1) / 1024]
    }
    function box(color, x, y, w, h) {
      c.fillStyle = color
      c.fillRect(x, y, w, h)
    }
    function word(s, y, size, color = '#ffffff', x = 240, limit = 408, weight = 700) {
      c.textAlign = 'center'
      c.fillStyle = color
      c.font = weight + ' ' + size + 'px Arial, "Apple SD Gothic Neo", sans-serif'
      c.fillText(s, x, y, limit)
    }
    function dusk(w, h) {
      const grad = c.createLinearGradient(0, 0, w * 0.25, h)
      ;['#101934', '#393273', '#a9538c', '#ff8264', '#ffa15b'].forEach((v, i) =>
        grad.addColorStop(i * 0.25, v)
      )
      box(grad, 0, 0, w, h)
    }
    art('night', 0, 0, 480, 1018, (w, h) => {
      dusk(w, h)
      const orb = c.createRadialGradient(259, 508, 32, 249, 514, 217)
      orb.addColorStop(0, '#fffbd4')
      orb.addColorStop(1, '#ffc678')
      c.fillStyle = orb
      c.beginPath()
      c.arc(243, 485, 195, 0, 6.29)
      c.fill()
      for (let j = 0; j < 3; j++) {
        for (let i = -1; i < 26; i++) {
          let y = Math.floor(563 + 108 * j + 105 * Math.sin(i * i + 37 * j))
          box(['#d6545d', '#65365d', '#231f48'][j], i * 22, y, 23, 550)
          if ((i + j) % 6 === 0) box('#814065', i * 22 + 16, y - 63, 2, 64)
          for (let k = 0; k < 17; k++)
            if (Math.sin(i * 6 + k * 18 + j) > 0.3) box('#ffb476', 22 * i + 5, y + 10 + k * 10, 11, 4)
        }
      }
      box('#131833', 0, 825, w, 230)
      c.lineWidth = 4
      c.strokeStyle = '#e1ff81'
      for (let j = 0; j < 3; j++) {
        c.beginPath()
        c.moveTo(-8, 806 + j * 9)
        c.bezierCurveTo(319, 836 + j * 5, 68, 484, 514, 423 + j * 19)
        c.stroke()
      }
      word('S E O U L    /    L I N E', 72, 23, '#cdedff')
      word('219', 253, 208, '#fcffda', 237, 408, 900)
      word('심   야   선', 332, 62)
      word('삼성역    →    역삼역', 892, 36, '#d4f879')
      word('T E H E R A N   R O', 954, 20)
    })
    for (const [j, s] of ['삼성', '선릉', '역삼'].entries())
      art('radio' + j, 484, 2 + j * 191, 538, 187, (w, h) => {
        box(['#204365', '#512e74', '#124e53'][j], 0, 0, w, h)
        for (let i = 0; i < 69; i++) {
          let v = 12 + Math.sin(i * 0.21 + j) * Math.sin(i * 0.48) * 62
          box(['#85edff', '#ffa1c3', '#c7ff86'][j], 292 + i * 4, 95 - Math.abs(v), 2, Math.abs(v) * 2)
        }
        word('0' + (j + 1) + '   /   219', 56, 26, '#f5fdab', 141)
        word(s, 137, 78, '#fff', 141)
      })
    for (const [i, s] of [
      '서울  219   ·   MILLENNIUM',
      '온  기     O N G I',
      'LAST   TRAIN   PRESS',
      '심야 정비소     /    0 2',
      '↑   지상 광장     PLAZA',
      '밀레니엄광장     B1    ↓',
    ].entries()) {
      art('shop' + i, 484, 578 + 74 * i, 538, 72, (w, h) => {
        box(i === 4 ? '#136862' : i === 5 ? '#212451' : '#2a2431', 0, 0, w, h)
        word(s, 50, 39, i < 4 ? '#ffe8ba' : '#f6fff2', w / 2, w - 40)
      })
    }
  })
  function put(id, x, y, z, w, h, yaw, both = false) {
    const [l, b, r, t] = marks[id],
      { pts, uv } = surfaces[Number(y < 0)]
    for (const s of both ? [1, -1] : [1]) {
      for (const i of [0, 1, 2, 0, 2, 3]) {
        const right = i === 1 || i === 2,
          u = (right ? 0.5 : -0.5) * s * w
        pts.push(x + Math.cos(yaw) * u, y + (i >= 2 ? 0.5 : -0.5) * h, z - Math.sin(yaw) * u)
        uv.push(right ? r : l, i >= 2 ? t : b)
      }
    }
  }
  function finish() {
    const material = new T.MeshBasicMaterial({ map })
    for (const [i, { pts, uv }] of surfaces.entries()) {
      const geo = new T.BufferGeometry()
      geo.setAttribute('position', new T.Float32BufferAttribute(pts, 3))
      geo.setAttribute('uv', new T.Float32BufferAttribute(uv, 2))
      const mesh = new T.Mesh(geo, material)
      if (i) mesh.layers.set(2)
      mesh.name = '광장 · 심야선 전광판'
      group.add(mesh)
    }
  }
  return { put, finish }
}
