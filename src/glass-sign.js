import { glassPoint, glassFront } from './glass-plan.js'

// Hand-cut single-line capitals. Extrude the strokes around the roof curve
// so that they keep a physical edge from the side, without loading a font.
const letters = {
  G: ['9788692908022070929454'],
  L: ['090090'],
  A: ['004990', '2272'],
  S: ['987929080625849391702001'],
  T: ['0999', '4940'],
  O: ['207092977929070220'],
  W: ['0920457099'],
  E: ['99090090', '0585'],
  R: ['00096998866505', '4590'],
}
export function glassLetters(height, vertex) {
  const line = 'GLASS TOWER'
  const emit = (p, k) => vertex(p[0], p[1], 0, 0, k, 0, 1, 1, height)
  const quad = (a, b, c, d, k = 17) => {
    for (const p of [a, b, c, a, c, d]) emit(p, k)
  }
  for (let i = 0; i < line.length; i++) {
    const glyph = letters[line[i]]
    if (!glyph) continue
    const center = (i - 5) * -3.52 + (i < 5 ? -0.63 : 0.63)
    const spot = ([x, y], d) => [glassPoint(center - x, glassFront(center - x, d)), height - 5.49 + y]
    for (const path of glyph) {
      const spine = []
      for (let j = 0; j < path.length; j += 2) spine.push([(+path[j] - 4.5) * 0.217, +path[j + 1] * 0.408])
      const directions = spine.slice(1).map(([x, y], j) => {
        const dx = x - spine[j][0],
          dy = y - spine[j][1],
          l = Math.hypot(dx, dy)
        return [-dy / l, dx / l]
      })
      const loop = path.slice(0, 2) === path.slice(-2)
      const edge = spine.map(([x, y], j) => {
        const a = directions[j - 1] || (loop ? directions.at(-1) : directions[0])
        const b = directions[j] || (loop ? directions[0] : directions.at(-1))
        const s = 0.237 / Math.max(0.41, 1 + a[0] * b[0] + a[1] * b[1])
        return [-1, 1].map((sign) => [x + sign * (a[0] + b[0]) * s, y + sign * (a[1] + b[1]) * s])
      })
      for (let j = 1; j < edge.length; j++) {
        const corners = [...edge[j - 1], edge[j][1], edge[j][0]]
        const face = corners.map((p) => spot(p, 0.669))
        const base = corners.map((p) => spot(p, 0.31))
        quad(...face, 16)
        for (let k = 0; k < 4; k++) {
          if ((k === 0 && (j > 1 || loop)) || (k === 2 && (j < edge.length - 1 || loop))) continue
          const l = (k + 1) % 4
          quad(base[k], face[k], face[l], base[l])
        }
      }
    }
  }
}
