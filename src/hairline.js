const { sin, cos, abs } = Math
// Circumferential landmarks on the *same* surface as the skin. A straight
// trimmed ellipsoid left a triangular opening at the temples.
const arc = [
  [0, 124],
  [0.19, 136],
  [0.43, 141],
  [0.65, 165],
  [0.8, 196],
  [0.97, 249],
  [1.093, 314],
  [1.16, 378],
  [1.188, 436],
  [1.197, 520],
  [1.266, 642],
  [1.315, 591],
  [1.409, 514],
  [1.55, 482],
  [1.662, 508],
  [1.731, 550],
  [1.762, 654],
  [1.861, 748],
  [2.038, 823],
  [2.37, 901],
  [2.66, 944],
  [Math.PI, 955],
]
export function rootDepth(angle) {
  const a = abs(angle)
  let i = 1
  while (i < arc.length - 1 && a > arc[i][0]) i++
  const [x, y] = arc[i - 1],
    [x1, y1] = arc[i]
  return y + ((a - x) / (x1 - x)) * (y1 - y) + 3.6 * sin(angle * 23) + 2.7 * cos(angle * 31.6)
}
