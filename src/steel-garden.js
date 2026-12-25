import * as T from 'three'
import { hash } from './world.js'
import { pots } from './steel-plan.js'

// Curved potted leaves and rolled ceramic rims. All six pots share a draw.
export function garden(group) {
  const positions = [],
    colors = [],
    indices = []
  const { sin, cos, PI } = Math
  for (const [x0, z] of pots)
    for (const side of [-1, 1]) {
      const x = x0 * side
      const seed = (x + 32) * 3.443 + z * 8.573
      function point(a, b, c, tint, s) {
        positions.push(x + a, b, z + c)
        colors.push(tint[0] * s, tint[1] * s, tint[2] * s)
      }
      let base = positions.length / 3
      const rows = [
        [0.022, 0.263, 0.19],
        [0.059, 0.268, 0.39],
        [0.073, 0.303, 0.92],
        [0.561, 0.421, 1.18],
        [0.626, 0.417, 1.24],
        [0.635, 0.389, 1.2],
        [0.586, 0.377, 0.31],
        [0.585, 0, 0.08],
      ]
      for (let j = 0; j < rows.length; j++) {
        const [y, r, value] = rows[j]
        for (let i = 0; i < 22; i++) {
          const a = (PI * i) / 11,
            d = base + j * 22 + i,
            n = base + j * 22 + ((i + 1) % 22)
          point(
            r * cos(a),
            y,
            r * sin(a),
            [0.54, 0.402, 0.248],
            value * (0.567 + 0.294 * cos(a + 1.633) + 0.119 * sin(19 * a))
          )
          if (j) indices.push(d - 22, n - 22, n, d - 22, n, d)
        }
      }
      const size = 0.89 + hash(seed) * 0.34
      for (let k = 0; k < 31; k++) {
        const a = k * 2.3994 + seed
        const b = hash(seed + 5 * k)
        const layer = (k % 5) / 4
        const span = (0.23 + 0.485 * layer) * (0.814 + b * 0.39)
        const high = size * (1.041 - 0.426 * layer + 0.29 * b)
        const curl = 0.516 * layer
        const c = [0.026 + b * 0.068, 0.089 + 0.137 * b, 0.045 + b * 0.043]
        const width = (0.074 + 0.079 * hash(31.6 * k)) * (1 - 0.27 * layer)
        const turn = hash(seed + 64.7 * k) - 0.5
        base = positions.length / 3
        for (let j = 0; j <= 9; j++) {
          const t = j / 9,
            angle = a + turn * t * 0.64
          const v = Math.max(0, sin(((t - 0.22) * PI) / 0.78))
          const y = 0.58 + high * (1 - (1 - t) ** 1.93) - curl * t ** 3
          const mid = 0.028 + span * t ** 1.37
          const w = 0.006 + width * v ** 0.704
          for (let s = -1; s <= 1; s++) {
            const edge = w * s
            const h = y + (s === 0 ? 0.21 * w : edge * turn) + 0.104 * w * cos(3 * t + a + s)
            const d = positions.length / 3
            point(
              mid * cos(angle) + edge * sin(angle),
              h,
              mid * sin(angle) - edge * cos(angle),
              c,
              (0.46 + t * 0.75) * (1.23 + s * 0.32 + 0.125 * sin(a))
            )
            if (j && s > -1) indices.push(d - 4, d - 3, d, d, d - 1, d - 4)
          }
        }
      }
    }
  const geo = new T.BufferGeometry()
  geo.setAttribute('position', new T.Float32BufferAttribute(positions, 3))
  geo.setAttribute('color', new T.Float32BufferAttribute(colors, 3))
  geo.setIndex(indices)
  const m = new T.Mesh(geo, new T.MeshBasicMaterial({ vertexColors: true, side: T.DoubleSide }))
  m.name = 'Mezzanine • planters'
  group.add(m)
}
