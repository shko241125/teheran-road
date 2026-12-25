import * as T from 'three'
import { bar, box, mesh, material, unlit } from './models.js'
import { cord, run } from './coachwork.js'

const { PI, sin, cos } = Math
const ice = '#b6eff4',
  vermillion = '#ff7550',
  white = '#f7ffff'

// Draw into the existing dashboard canvas only when the instrument values
// change. The central needle represents actual road speed, not engine rpm.
export function cluster(c, v, turn, charge, boost) {
  const speed = Math.round(Math.abs(v) * 3.6)
  c.save()
  c.fillStyle = '#080d17'
  c.fillRect(0, 0, 640, 224)
  c.translate(320, 112)
  c.textAlign = 'center'
  c.textBaseline = 'middle'
  function label(str, x, y, size, color = white) {
    c.fillStyle = color
    c.font = 'bold ' + size + 'px Arial'
    c.fillText(str, x, y)
  }
  function path(x, y, r, a, b, stroke, w) {
    c.lineWidth = w
    c.strokeStyle = stroke
    c.beginPath()
    c.arc(x, y, r, a, b)
    c.stroke()
  }
  for (const j of [-1, 1, 0]) {
    const x = j * 195,
      r = j ? 78 : 106
    const shade = c.createRadialGradient(x, -r * 0.36, 2, x, 0, r)
    shade.addColorStop(0, '#243544')
    shade.addColorStop(0.77, '#0b1320')
    shade.addColorStop(1, '#1e2b39')
    c.fillStyle = shade
    c.beginPath()
    c.arc(x, 0, r, 0, 2 * PI)
    c.fill()
    path(x, 0, r, -PI, PI, '#93a2a9', 2)
    const start = PI * 0.733,
      arc = PI * 1.534
    const fill = j === 1 ? charge / 100 : j === -1 ? Math.min(1, Math.abs(turn)) : speed / 220
    path(x, 0, r - 6, start, start + arc, '#1b2836', 6)
    path(x, 0, r - 6, start, start + fill * arc, boost > 0 ? vermillion : ice, 6)
    const n = j ? 20 : 44
    for (let i = 0; i <= n; i++) {
      const a = start + (i * arc) / n,
        t = i % (j ? 5 : 4) === 0
      c.strokeStyle = !j && i > 36 ? vermillion : t ? '#eefbff' : '#91a5b7'
      c.lineWidth = t ? 3 : 1.5
      c.beginPath()
      c.moveTo(x + cos(a) * (r - 9), sin(a) * (r - 9))
      c.lineTo(x + cos(a) * (r - (t ? 21 : 15)), sin(a) * (r - (t ? 21 : 15)))
      c.stroke()
    }
    if (!j) {
      const theta = start + arc * fill
      c.lineWidth = 5
      c.strokeStyle = vermillion
      c.beginPath()
      c.moveTo(67 * cos(theta), 67 * sin(theta))
      c.lineTo(103 * cos(theta), 103 * sin(theta))
      c.stroke()
    }
  }
  label('SEOLHO', 0, -54, 18, ice)
  label(speed, 0, -1, 78)
  label('km/h', 0, 55, 23, ice)
  label(v < -0.1 ? 'R' : speed ? 'D' : 'P', -195, -5, 60)
  label('RR', -195, 41, 20, ice)
  label(Math.round(charge), 195, -3, 46)
  label(boost > 0 ? 'PUSH' : 'PWR', 195, 40, 19, boost > 0 ? vermillion : ice)
  if (Math.abs(turn) > 0.39) label(turn > 0 ? '›' : '‹', Math.sign(turn) * 294, -9, 54, '#aeff8c')
  c.restore()
}

export function touringDash(g, wheel, x, y) {
  const dark = 0x121723,
    russet = 0x612f25,
    stitch = 0xc79983,
    brushed = 0x919694
  const lume = unlit(0xc6eff6)
  const iceBlue = unlit(0x80bbce)
  const red = unlit(0xf7653c)
  const ring = (group, x, y, z, r, section, color, seg = 40) =>
    mesh(group, new T.TorusGeometry(r, section, 6, seg), material(color), x, y, z)
  const cap = (group, x, y, z, r, len, color) => {
    const a = mesh(group, new T.CylinderGeometry(r, r * 0.974, len, 42), material(color), x, y, z)
    a.rotation.x = Math.PI * 0.5
    return a
  }
  // Wrapped binnacle, returned pad at the windscreen and stitched valances.
  box(g, 0, y + 0.013, -0.733, 1.404, 0.091, 0.249, dark, 0.041)
  box(g, 0, y + 0.041, -0.655, 1.455, 0.057, 0.163, russet, 0.026)
  box(g, 0, y + 0.052, -0.64, 1.461, 0.062, 0.142, dark, 0.029)
  for (const side of [-1, 1]) {
    box(g, side * 0.69, y + 0.021, 0.018, 0.096, 0.124, 1.47, dark, 0.043)
    box(g, side * 0.667, y + 0.016, -0.009, 0.054, 0.094, 1.392, russet, 0.025)
    box(g, side * 0.654, y + 0.028, -0.016, 0.041, 0.083, 1.394, dark, 0.02)
    for (let k = 0; k < 2; k++) {
      const points = run(-0.606, 0.633, 17, (z) => [
        side * (0.643 + k * 0.004),
        y + 0.067 + 0.003 * cos(4 * z),
        z,
      ])
      cord(g, points, 0.00135, stitch, 22, 4)
    }
    // Enclose the lower door pockets and the bare edge of the foot mat.
    box(g, side * 0.63, 0.491, -0.045, 0.147, 0.112, 1.48, dark, 0.038)
    bar(g, [side * 0.672, y - 0.098, 0.493], [side * 0.658, y - 0.095, -0.481], 0.0022, iceBlue)
  }
  const hood = (a, b, d = 0) => [
    x + a * 0.223,
    y + 0.126 + 0.062 * (1 - Math.abs(a) ** 3) + d - 0.021 * b,
    -0.513 - 0.174 * b,
  ]
  for (let i = 0; i < 2; i++) {
    const pts = run(-1, 1, 27, (a) => hood(a, 0.08 + i * 0.058, 0.003))
    cord(g, pts, 0.00145, stitch, 32, 4)
  }
  for (let i = 0; i <= 7; i++) {
    const line = run(-1, 1, 37, (a) => hood(a, i / 7))
    cord(g, line, 0.0145, dark, 39, 7)
  }
  // Dash timer. The hand follows the in-game mission timer.
  const at = 0.072,
    cy = y + 0.124,
    z = -0.648
  box(g, at, cy - 0.042, z - 0.031, 0.159, 0.072, 0.117, dark, 0.035)
  cap(g, at, cy, z - 0.037, 0.064, 0.085, dark)
  ring(g, at, cy, z + 0.005, 0.058, 0.0043, brushed)
  cap(g, at, cy, z + 0.006, 0.052, 0.005, 0x080e18)
  for (let i = 0; i < 48; i++) {
    const a = (i * PI) / 24,
      major = i % 4 === 0
    const mark = box(
      g,
      at + sin(a) * 0.045,
      cy + cos(a) * 0.045,
      z + 0.009,
      major ? 0.0027 : 0.0013,
      major ? 0.009 : 0.004,
      0.0019,
      i ? lume : red
    )
    mark.rotation.z = -a
  }
  const hand = new T.Group()
  hand.name = 'stage timer'
  hand.position.set(at, cy, z + 0.011)
  g.add(hand)
  box(hand, 0, 0.016, 0, 0.003, 0.052, 0.0024, red)
  cap(g, at, cy, z + 0.014, 0.0049, 0.003, brushed)
  // Recessed horn pad, chevron, aluminium shift paddles, grip seams.
  cap(wheel, 0, 0, 0.046, 0.067, 0.024, 0x121621)
  ring(wheel, 0, 0, 0.059, 0.064, 0.0023, brushed)
  for (const s of [-1, 1]) {
    bar(wheel, [s * 0.024, 0.009, 0.061], [0, -0.016, 0.061], 0.003, brushed)
    bar(wheel, [s * 0.016, 0.018, 0.061], [0, 0.002, 0.061], 0.002, iceBlue)
    box(wheel, s * 0.113, 0.045, -0.035, 0.023, 0.097, 0.013, brushed, 0.006).rotation.z = -s * 0.206
    box(wheel, s * 0.104, 0.075, -0.027, 0.009, 0.002, 0.002, dark)
    if (s === 1) box(wheel, s * 0.104, 0.075, -0.027, 0.002, 0.009, 0.002, dark)
    const points = run(-1.37, 1.37, 28, (a) => [s * 0.162 * cos(a), 0.152 * sin(a), 0.015])
    cord(wheel, points, 0.0016, russet, 34, 4)
    for (let k = 0; k < 17; k++) {
      const a = -1.334 + k * 0.164
      const b = a + 0.053
      bar(
        wheel,
        [s * 0.164 * cos(a), 0.154 * sin(a), 0.016],
        [s * 0.164 * cos(b), 0.154 * sin(b), 0.016],
        0.0009,
        stitch
      )
    }
  }
  return (t) => (hand.rotation.z = (-t * PI) / 30)
}
