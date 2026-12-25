import { axis, toe, top, end, posts } from './grove-plan.js'
import { depth, tread, flights, rise } from './square-plan.js'

// Run in the opposite direction from the landmark cut into the avenue.
// Each level extends back to the next nosing, or across a flat rest.
export function platforms() {
  const changes = []
  for (const start of flights) for (let i = 0; i < 10; i++) changes.push(top - start - i * tread - 0.032)
  changes.reverse()
  return changes.map((x, i) => [x, changes[i + 1] ?? end, (i + 1) * rise])
}
export function gardenSteps({ box, lit, rail }) {
  const smoke = 0x4c4a4f,
    bronze = 0x846449
  const levels = platforms()
  for (const [i, [x, b, y]] of levels.entries()) {
    const X = (x + b) / 2
    box(X, (y - 0.065) / 2, axis, b - x, y - 0.065, 8.93, smoke)
    box(X, y - 0.033, axis, b - x, 0.066, 8.93, i === 29 ? 0xa69987 : 0xbbafa0)
    box(x - 0.017, y - 0.031, axis, 0.035, 0.06, 8.93, 0xe8d8ba)
    box(x + 0.042, y + 0.002, axis, 0.025, 0.004, 8.78, 0x816951)
    if (i % 10 === 9 || i === 0)
      for (let j = 0; j < 2; j++) box(x + 0.21 + 0.15 * j, y + 0.003, axis, 0.108, 0.004, 7.53, 0xd59947)
    for (const s of [-1, 1]) {
      lit(x - 0.003, y - 0.098, axis + 3.81 * s, 0.016, 0.031, 1.01, 0xffcd7a)
      box(X, y / 2 + 0.091, axis + s * 4.476, b - x, y + 0.182, 0.236, 0x8a7e76)
      if (i % 2 === 0 || i === 29 || i % 10 === 9) {
        const z = axis + s * 4.343
        box(x + 0.083, y + 0.47, z, 0.053, 0.929, 0.057, bronze)
        box(x + 0.083, y + 0.08, z, 0.095, 0.16, 0.095, smoke)
      }
    }
  }
  for (const z of posts) {
    box(toe - 2.52, 0.345, z, 0.18, 0.69, 0.18, 0x37434b)
    lit(toe - 2.52, 0.731, z, 0.164, 0.082, 0.164, 0xffedc6)
    box(toe - 2.52, 0.788, z, 0.186, 0.032, 0.186, 0x393840)
    box(toe - 2.52, 0.041, z, 0.25, 0.082, 0.25, bronze)
  }
  for (const side of [-1, 1]) {
    const z = axis + side * 4.343
    const joints = [[toe, 0]]
    for (let i = 0; i < 30; i += 10) {
      const [x, , y] = levels[i],
        [b, c, h] = levels[i + 9]
      joints.push([x, y], [b + 0.08, h], [c - (i === 20 ? 0.15 : 0.4), h])
      if (i < 20) box(c - 0.42, h + 0.469, z, 0.057, 0.94, 0.057, bronze)
    }
    for (let j = 1; j < joints.length; j++) {
      const [x, y] = joints[j - 1],
        [b, h] = joints[j]
      for (const lift of [0.926, 0.66]) {
        rail([x, y + lift, z], [b, h + lift, z], lift > 0.9 ? 0.074 : 0.044, bronze)
      }
      rail([x, y + 0.878, z], [b, h + 0.878, z], 0.013, 0xffdda0, true)
    }
    for (let x = top + 0.65; x < end; x += 1.463) {
      box(x, depth + 0.455, z, 0.054, 0.91, 0.054, bronze)
      box(x, depth + 0.407, z, 0.081, 0.079, 0.081, 0xcc9855)
      box(x, depth + 0.168, z, 0.081, 0.32, 0.081, 0x49392f)
      for (const s of [-1, 1]) {
        rail([x, depth + 0.62, z], [x + 0.24 * s, depth + 0.88, z], 0.026, bronze)
      }
    }
    rail([top, depth + 0.411, z], [end, depth + 0.411, z], 0.028, 0x9d7649)
    lit((top + end) / 2, depth + 0.138, z - side * 0.02, end - top, 0.031, 0.084, 0xffcf87)
  }
  box(end, depth + 0.26, axis, 0.23, 0.52, 9.18, 0x928573)
  for (let i = -3; i <= 3; i++) box(end, depth + 0.723, axis + i * 1.436, 0.069, 0.413, 0.054, bronze)
  box(end, depth + 0.933, axis, 0.089, 0.073, 8.93, bronze)
}
