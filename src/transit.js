import * as T from 'three'
import { streetSites } from './transit-layout.js'
import { hash } from './world.js'

// The 2D sign painters share an atlas. A back face has its own readable orientation.
function signage(canvasTexture, chunk, chunks) {
  const keys = new Map(),
    w = 400,
    h = 112
  const tex = canvasTexture(2048, 2048, () => {})
  const ink = tex.image.getContext('2d')
  const mat = new T.MeshBasicMaterial({ map: tex })
  function get(title, subtitle, kind) {
    const key = kind + title
    if (keys.has(key)) return keys.get(key)
    const idx = keys.size
    if (idx >= 90) throw Error('Station atlas exhausted')
    const x = (idx % 5) * w,
      y = Math.floor(idx / 5) * h
    const c = ink
    const color = {
      exit: '#087751',
      bus: '#143a89',
      number: '#1a3039',
      parking: '#184bba',
      bike: '#136459',
      charge: '#1b7866',
    }[kind]
    const stripe = kind === 'bus' ? '#7dd6ff' : kind === 'exit' ? '#75ef8e' : '#ffdd5d'
    c.save()
    c.translate(x, y)
    c.fillStyle = color
    c.fillRect(0, 0, w, h)
    c.fillStyle = stripe
    c.fillRect(1, 3, w - 2, 4)
    c.fillRect(1, h - 7, w - 2, 3)
    const square = kind === 'number'
    c.textAlign = 'center'
    c.fillStyle = square ? '#ffcf36' : 'white'
    const family = 'Arial, "Apple SD Gothic Neo", sans-serif'
    if (kind === 'exit') {
      const [station, num] = title.trim().split(/\s+/)
      const code = station === '삼성역' ? '219' : station === '선릉역' ? '220' : '221'
      c.fillStyle = '#122735'
      c.fillRect(0, 0, w, h)
      c.fillStyle = '#2ec57c'
      c.fillRect(0, 0, w, 7)
      c.beginPath()
      c.arc(56, 57, 39, 0, Math.PI * 2)
      c.fill()
      c.fillStyle = '#101c23'
      c.font = '900 33px ' + family
      c.fillText(code, 56, 69)
      c.fillStyle = '#fafcff'
      c.font = '900 55px ' + family
      c.fillText(station, 196, 61, 178)
      c.font = 'bold 28px ' + family
      c.fillText(subtitle.split(' ')[0], 196, 94, 193)
      c.fillStyle = '#ffca37'
      c.fillRect(303, 7, 97, 105)
      c.fillStyle = '#112638'
      c.font = '900 63px ' + family
      c.fillText(num.replace('번', ''), 349, 68, 80)
      c.font = '900 23px ' + family
      c.fillText('출구', 349, 96)
    } else {
      c.font = '900 ' + (subtitle ? 48 : square ? 76 : 61) + 'px ' + family
      c.fillText(title, w * 0.5, subtitle ? 58 : 81, square ? 92 : w - 26)
      if (subtitle) {
        c.fillStyle = kind === 'bus' ? '#bfe3ff' : '#c3ffc7'
        c.font = 'bold 27px ' + family
        c.fillText(subtitle, w * 0.5, 92, w - 27)
      }
    }
    c.restore()
    const l = (x + (square ? 145 : 5)) / 2048,
      r = (x + w - (square ? 145 : 5)) / 2048
    const t = 1 - (y + 2) / 2048,
      b = 1 - (y + h - 2) / 2048
    const uv = [
      [l, b],
      [r, b],
      [r, t],
      [l, t],
    ]
    keys.set(key, uv)
    return uv
  }
  function face(x, y, z, W, H, ry, title, sub, kind) {
    const a = chunk(x, z)
    if (!a.transit) a.transit = { vertices: [], uv: [] }
    const uv = get(title, sub, kind)
    for (let k of [0, 1, 2, 0, 2, 3]) {
      let right = k === 1 || k === 2 ? W / 2 : -W / 2,
        up = k >= 2 ? H / 2 : -H / 2
      a.transit.vertices.push(x + right * Math.cos(ry), y + up, z - right * Math.sin(ry))
      a.transit.uv.push(...uv[k])
    }
  }
  function finish() {
    tex.needsUpdate = true
    for (const part of chunks.values()) {
      const a = part.transit
      if (!a) continue
      const geo = new T.BufferGeometry()
      geo.setAttribute('position', new T.Float32BufferAttribute(a.vertices, 3))
      geo.setAttribute('uv', new T.Float32BufferAttribute(a.uv, 2))
      part.group.add(new T.Mesh(geo, mat))
      delete part.transit
    }
  }
  return { face, finish }
}
const steel = 0x454a59,
  aluminium = 0x8b909a,
  ink = 0x182034,
  wall = 0x555864
const glass = new T.MeshBasicMaterial({ transparent: true, opacity: 0.23, depthWrite: false })
const loop = new T.TorusGeometry(0.31, 0.031, 5, 16)
export function furnishTransit({ item, bright, glow, canvasTexture, chunk, chunks }) {
  const cards = signage(canvasTexture, chunk, chunks)
  for (const { w, d, x, y, z, yaw, label, type, id } of streetSites) {
    const sn = Math.sin(yaw),
      cs = Math.cos(yaw),
      at = (l, f) => [x + cs * l + sn * f, z - sn * l + cs * f]
    const box = (l, u, f, b, h, d, color, rx = 0, mat, extra = 0, geo) => {
      const [X, Z] = at(l, f)
      item(X, y + u, Z, b, h, d, color, yaw + extra, geo, mat, rx)
    }
    const led = (l, u, f, b, h, d, c) => {
      const [X, Z] = at(l, f)
      bright(X, y + u, Z, b, h, d, c, yaw)
    }
    const plate = (l, u, f, b, h, label, small = '', yawAdd = 0, category = type) => {
      const [X, Z] = at(l, f)
      cards.face(X, y + u, Z, b, h, yaw + yawAdd, label, small, category)
    }
    const tube = (l, a, b, c) => {
      const du = b[0] - a[0],
        df = b[1] - a[1]
      box(l, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2, 0.041, 0.041, Math.hypot(du, df), c, -Math.atan2(du, df))
    }
    const exit = type === 'exit',
      bus = type === 'bus'
    const half = w / 2,
      edge = d / 2
    if (exit) {
      const num = id.split(' ')[1]
      const station = id.split(' ')[0]
      const roman = station === '삼성역' ? 'Samseong' : station === '선릉역' ? 'Seolleung' : 'Yeoksam'
      const l = half - 0.11,
        f = edge - 0.1
      box(l, 1.82, f, 0.23, 3.64, 0.24, ink)
      box(l, 0.175, f, 0.34, 0.35, 0.32, steel)
      box(l, 1.858, f + 0.122, 0.046, 2.883, 0.018, aluminium)
      for (const h of [0.37, 1.14, 3.285]) box(l, h, f, 0.253, 0.052, 0.27, 0x93a3ac)
      box(l, 3.84, f, 0.885, 0.895, 0.32, 0x152b2f)
      for (const s of [-1, 1])
        plate(l, 3.84, f + s * 0.166, 0.86, 0.865, num, '', s === 1 ? 0 : Math.PI, 'number')
      led(l, 4.34, f, 0.886, 0.092, 0.343, 0x4bffa6)
      if (w < 1) continue
      // A stepped inset and a dark landing under the arched glass roof.
      box(0, 0.052, 0, w - 0.04, 0.094, d - 0.12, 0x292435)
      for (let j = 0; j < 13; j++) {
        const threshold = j / 13
        const tone = new T.Color(0x99929c).multiplyScalar(0.08 + 0.56 * threshold).getHex()
        box(half - 0.14 - (12 - j) * 0.235, 0.115, 0, 0.204, 0.036, d - 0.38, tone)
      }
      for (const side of [-1, 1]) {
        const f = side * (edge - 0.12)
        box(0, 0.375, f, w - 0.15, 0.75, 0.225, wall)
        box(0, 0.785, f, w - 0.05, 0.071, 0.272, aluminium)
        box(0, 1.746, f, w - 0.32, 1.85, 0.046, 0x63b3ce, 0, glass)
        // Paired rails, contrasting glass safety bands and low granite panels.
        box(0, 0.096, f, w - 0.08, 0.171, 0.243, 0x292c37)
        box(0, 1.06, f - side * 0.156, w - 0.14, 0.052, 0.054, 0xb8bfc4)
        box(0, 1.518, f, w - 0.34, 0.072, 0.057, 0x89a6ab)
        box(0, 1.617, f, w - 0.34, 0.023, 0.057, 0xd9d8c3)
        for (const i of [-0.42, -0.21, 0, 0.21, 0.42]) {
          box(i * w, 0.93, f - side * 0.155, 0.032, 0.27, 0.034, aluminium)
          box(i * w, 0.42, f, 0.019, 0.552, 0.234, steel)
        }
        for (const i of [-0.438, -0.337, -0.246, 0.246, 0.337, 0.438])
          box(i * w, 1.518, f, 0.138, 0.075, 0.059, 0x157a65)
        box(0, 2.62, f, w + 0.19, 0.14, 0.207, steel)
        led(0, 2.529, f - side * 0.045, w - 0.33, 0.043, 0.07, 0xffeba9)
        for (let t of [-0.467, -0.182, 0.182, 0.467]) {
          box(w * t, 1.708, f, 0.116, 1.89, 0.129, aluminium)
          box(w * t, 1.122, f, 0.138, 0.099, 0.147, steel)
        }
        box(0, 2.441, f + side * 0.08, 3.55, 0.66, 0.16, 0x155542)
        plate(
          0,
          2.44,
          f + side * 0.167,
          3.45,
          0.624,
          label,
          roman + '   ·   Line 2',
          side === 1 ? 0 : Math.PI
        )
        box(side * half, 2.55, 0, 0.159, 0.69, d - 0.22, 0x086842)
        plate(
          side * (half + 0.086),
          2.55,
          0,
          d - 0.244,
          0.655,
          label,
          roman + '   ·   Line 2',
          (side * Math.PI) / 2
        )
      }
      for (let r = -3; r <= 3; r++) {
        const f = (r * d) / 7,
          level = 3.155 - 0.16 * f * f
        const slope = Math.atan(f * 0.32)
        box(0, level, f, w + 0.26, 0.063, d / 6.4, 0x90dbe0, slope, glass)
        for (const c of [-0.458, -0.176, 0.176, 0.458])
          box(w * c, level + 0.042, f, 0.094, 0.091, d / 6.3, steel, slope)
      }
      for (let j = 0; j < 10; j++) {
        const pos = -1.186 + j * 0.263
        box(half + 0.31, 0.022, pos, 0.245, 0.038, 0.241, 0xdca43d)
        for (const i of [-1, 0, 1]) box(half + 0.31 + i * 0.073, 0.045, pos, 0.031, 0.013, 0.17, 0xf6c554)
      }
      for (const s of [-1, 1]) {
        if (s < 0) box(s * (half - 0.089), 1.49, 0, 0.051, 0.073, d - 0.256, 0x7f999a)
        box(s * (half - 0.092), 2.162, 0, 0.069, 0.064, d - 0.184, steel)
      }
      box(-half + 0.08, 1.205, 0, 0.16, 2.38, d - 0.14, 0x1d2531)
      continue
    }
    if (bus) {
      const stop = label.replaceAll('.', ' · ')
      const line = '야간 순환   /   219'
      const l = -half + 0.211
      box(l, 1.79, edge - 0.17, 0.119, 3.56, 0.132, steel)
      box(l, 3.21, edge - 0.17, 0.98, 0.63, 0.168, 0x1a3461)
      plate(l, 3.21, edge - 0.077, 0.94, 0.59, '219')
      if (w < 1) continue
      box(0, 0.033, 0, w + 0.16, 0.066, d + 0.06, 0x575566)
      box(0, 2.854, 0, w + 0.2, 0.146, d + 0.26, ink)
      box(0, 2.96, 0, w + 0.07, 0.069, d + 0.081, steel)
      led(0, 2.764, 0, w * 0.86, 0.035, 0.882, 0xffe9b5)
      const back = 0.16 - edge
      box(0, 1.52, back, w - 0.28, 2.58, 0.057, 0x92cce6, 0, glass)
      box(0, 0.903, back, w - 0.31, 0.06, 0.115, aluminium)
      for (const s of [-1, 1]) {
        for (let j of [0.46, 0.17]) box(w * s * j, 1.416, back, 0.122, 2.82, 0.138, steel)
        box(w * s * 0.46, 1.405, 0.408, 0.11, 2.84, 0.124, steel)
        box(s * (half - 0.15), 2.55, 0, 0.188, 0.509, d + 0.15, 0x192c59)
        plate(s * (half - 0.05), 2.55, 0, d + 0.117, 0.465, stop, '', (s * Math.PI) / 2)
      }
      box(0, 2.55, edge + 0.021, w - 0.19, 0.53, 0.108, 0x172147)
      plate(0, 2.55, edge + 0.082, Math.min(4.32, w - 0.68), 0.5, stop)
      plate(w * 0.089, 1.842, back + 0.072, w * 0.517, 0.751, stop, line)
      // Four individual seats, a timetable, LED stop board and tactile paving.
      for (let j = -1; j <= 2; j++) {
        const x = j * w * 0.149
        box(x, 0.51, -0.341, w * 0.134, 0.125, 0.57, 0x844133)
        box(x, 0.725, -0.628, w * 0.134, 0.32, 0.106, 0xa45636, 0.157)
        box(x, 0.255, -0.391, 0.143, 0.453, 0.199, ink)
      }
      box(-0.365 * w, 1.398, back + 0.089, 0.979, 1.814, 0.173, ink)
      led(-0.365 * w, 1.367, back + 0.184, 0.877, 1.627, 0.037, 0xd8d6c8)
      for (let i = 0; i < 9; i++)
        led(
          -0.365 * w,
          1.997 - 0.142 * i,
          back + 0.208,
          0.63,
          0.048,
          0.02,
          i % 3 === 0 ? 0x0a609d : 0x576472
        )
      box(0.325 * w, 2.292, 0.418, 1.508, 0.474, 0.186, ink)
      plate(0.325 * w, 2.292, 0.52, 1.466, 0.446, '219   운행 중', '', 0, 'parking')
      for (let j = -5; j <= 5; j++) led(j * 0.311, 0.069, edge - 0.181, 0.295, 0.048, 0.293, 0xe7ae3e)
      continue
    }
    if (type === 'bike') {
      box(0, 0.065, 0, w, 0.114, 0.468, steel)
      box(-half, 1.011, 0, 0.292, 2.036, 0.246, ink)
      box(-half, 2.09, 0, 1.88, 0.536, 0.148, ink)
      for (let s of [-1, 1]) plate(-half, 2.09, s * 0.081, 1.83, 0.504, label, '', s === 1 ? 0 : Math.PI)
      for (let i = 0; i < 5; i++) {
        const l = -half + 0.71 + i * 0.868
        box(l, 0.345, 0, 0.136, 0.619, 0.17, aluminium)
        led(l, 0.667, 0, 0.122, 0.059, 0.16, 0x4effaa)
        if (hash(id + i * 3) < 0.29) continue
        const color = 0x8ed697
        for (let f of [-0.572, 0.571]) box(l, 0.345, f, 1, 1, 1, 0x171927, 0, undefined, Math.PI / 2, loop)
        tube(l, [0.345, -0.57], [0.353, 0.071], color)
        tube(l, [0.345, -0.57], [0.856, -0.16], color)
        tube(l, [0.353, 0.071], [0.869, -0.167], color)
        tube(l, [0.463, 0.045], [0.765, 0.49], color)
        tube(l, [0.345, 0.57], [1.13, 0.46], steel)
        box(l, 0.905, -0.161, 0.19, 0.092, 0.285, ink)
        box(l, 1.103, 0.483, 0.547, 0.042, 0.06, ink)
        box(l, 0.832, 0.758, 0.427, 0.304, 0.296, 0x2b3940)
      }
      continue
    }
    if (type === 'light') {
      const level = 5.67 + hash(id) * 1.93
      box(0, level / 2, 0, 0.12, level, 0.12, 0x393542)
      box(0, 0.6, 0, 0.226, 1.2, 0.226, 0x403b42)
      box(0, level - 0.111, 0.592, 0.084, 0.092, 1.283, 0x474455)
      box(0, level - 0.159, 1.315, 0.504, 0.127, 0.913, ink)
      led(0, level - 0.241, 1.315, 0.474, 0.072, 0.871, 0xffdf96)
      const [X, Z] = at(0, 1.315)
      glow(X, y + level - 0.228, Z, 4.562, 4.4, 0xffa147, yaw)
      glow(X, y + level - 0.228, Z, 4.562, 4.4, 0xf68d4c, yaw + Math.PI / 2)
      continue
    }
    box(0, 1.02, 0, 0.142, 2.03, 0.153, steel)
    box(0, 2.56, 0, 1.254, 1.232, 0.23, ink)
    for (let side of [-1, 1]) {
      const angle = side > 0 ? 0 : Math.PI
      plate(0, 2.753, side * 0.126, 1.144, 0.719, type === 'charge' ? 'EV' : 'P', '', angle)
      plate(0, 2.15, side * 0.126, 1.14, 0.309, label, '', angle)
    }
    if (type === 'charge') {
      box(0.434, 0.91, 0, 0.68, 1.83, 0.482, 0x768492)
      box(0.434, 1.189, 0.242, 0.472, 0.464, 0.072, ink)
      led(0.434, 1.383, 0.286, 0.338, 0.053, 0.03, 0x42ffcb)
    }
  }
  cards.finish()
}
