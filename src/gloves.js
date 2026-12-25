import * as T from 'three'
import { parts, taper, cloth, section, eased } from './cloth-parts.js'
const { sin, cos, PI, exp, abs } = Math
const bell = (t) => exp(-t * t)
const black = 0x151622,
  coal = 0x242433,
  stitch = 0x786354,
  graphite = 0x373746,
  leather = 0x292732
// Four fingers from the index to the little finger, in mm. The middle
// joint and fingertip do not close as one rigid clamp.
const digits = [
  [89, 34, 23, 19, 9.31, -27.4],
  [92, 37, 25, 20, 9.74, -8.9],
  [88, 35, 23, 19, 9.37, 9.52],
  [82, 29, 19, 16, 8.54, 27.2],
]
const palm = [
  [-33, 30, 33, 0],
  [-12, 28, 31, 0],
  [6, 26, 30, 0],
  [24, 23, 31, -0.7],
  [52, 20, 35, -2.4],
  [72, 18.61, 38, -1.7],
  [86, 16.22, 37, 0.21],
  [94, 13.43, 34, -0.6],
  [99, 9.93, 30, -2.7],
  [103, 1.25, 23, -3],
]
const thumb = [
  [34, -7, -19, 8.74],
  [48, -9.6, -23, 14.2],
  [61, -16, -32, 13.64],
  [72, -23, -40, 12.36],
  [84, -26, -46, 11.24],
  [99, -28, -48, 10.48],
  [111, -30, -47.41, 9.87],
  [117, -31, -46, 6.92],
  [119, -31, -45, 0.2],
]
function shape(s) {
  const piece = parts(s)
  const { grid, cord } = piece
  const labels = []
  const joint = [[0, 0, 0]],
    parents = [-1]
  const add = (x, y, z, p = 0) => {
    const k = joint.length
    joint.push([x * s, y, z])
    parents.push(p)
    return k
  }
  const band = (a, y, lift = 0) => {
    const [r, w, mid] = section(palm, y)
    const c = cos(a),
      v = sin(a)
    const bulge = 2.77 * bell((y - 57) / 23) * Math.max(0, -v)
    return [
      taper(c, 0.81) * (r + lift) + 0.85 * sin(y * 0.066),
      -y,
      mid + taper(v, 0.87) * (w + bulge + lift),
    ]
  }
  grid(
    32,
    34,
    (u, v) => {
      const a = 2 * PI * u,
        y = -33 + 136 * v
      return [...band(a, y, 0.37 * sin(y * 0.65 + 1.83 * a)), 0.817 + 0.17 * Math.max(0, cos(a))]
    },
    (u, v) => (v < 0.41 ? black : coal),
    { loop: true }
  )
  grid(
    36,
    10,
    (u, v) => band(u * PI * 2, -20 + 31 * v + 5 * sin(u * 2 * PI), 2.1 + 1.46 * sin(v * PI)),
    (u, v) => (v < 0.18 || v > 0.82 ? graphite : black),
    { loop: true }
  )
  grid(
    14,
    7,
    (u, v) => {
      const a = (u - 0.5) * 1.57
      return band(a, -14 + 19 * v + 5 * sin(a), 4.25 + 1.93 * sin(v * PI) * sin(u * PI))
    },
    graphite
  )
  for (const d of [0, 6.4]) {
    cord(
      Array.from({ length: 8 }, (_, i) => band(-0.38 + 0.12 * i, d - 11 + 0.37 * i, 5.82)),
      0.72,
      d ? 0xc27d4d : 0x978b74,
      10,
      5
    )
  }
  // Shallow cushions extend over the proximal knuckles. Separate seams
  // leave enough room for the palm to open against the radio.
  for (let i = 0; i < 4; i++) {
    grid(
      15,
      12,
      (u, v) => {
        const edge = Math.abs(u - 0.5) * 2
        const h = 33 + 10 * edge ** 2 + (digits[i][0] - 28 - 15 * edge ** 2) * v
        const a = (i - 1.5) * 0.479 + (u - 0.5) * (0.289 + 0.193 * v) * (0.578 + 0.42 * sin(PI * v))
        const pad = 5.13 * bell((v - 0.72) / 0.273) + 2.31 * v
        return [
          ...band(a, h, 0.53 + pad * sin(PI * u) ** 0.77 * sin(PI * v) ** 0.52),
          0.767 + 0.231 * sin(PI * u),
        ]
      },
      i % 2 ? 0x363442 : 0x30313e
    )
    const path = Array.from({ length: 9 }, (_, j) =>
      band((i - 1.5) * 0.477 - 0.169 - 0.046 * sin((j * PI) / 8), 32 + j * 6.1, 1.07)
    )
    cord(path, 0.74, i % 2 ? 0x625141 : 0x141721, 11, 4)
  }
  const first = piece.count
  for (const [i, [h, one, two, three, r, z]] of digits.entries()) {
    const digit = add(0, -h, z)
    add(0, -h - one, z, digit)
    add(0, -h - one - two, z, digit + 1)
    const length = one + two + three,
      base = piece.count
    const path = (a, t, offset = 0) => {
      const baseRadius =
        r * (1.036 - 0.197 * t + 0.065 * bell((t - 0.44) / 0.082) + 0.071 * bell((t - 0.76) / 0.086))
      const end = Math.sqrt(Math.max(0.0001, 1 - ((Math.max(0.854, t) - 0.854) / 0.146) ** 2))
      const width = baseRadius * end + offset
      return [cos(a) * width, -h - length * t, z + sin(a) * width * 0.944 + (i - 1.5) * 1.68 * t]
    }
    grid(
      14,
      22,
      (u, t) => {
        const wrinkle = 0.048 * cos(t * 79) * bell((t - 0.45) / 0.109)
        const point = path(PI * 2 * u, t, wrinkle * 6)
        const shade = 0.95 - 0.17 * bell((t - 0.45) / 0.041) - 0.16 * bell((t - 0.762) / 0.041) + wrinkle
        return [...point, shade]
      },
      (u, v) => (v > 0.835 ? black : Math.cos(u * 2 * PI) > -0.07 ? leather : 0x1b1c25),
      { loop: true }
    )
    for (const side of [-1, 1])
      cord(
        Array.from({ length: 10 }, (_, j) => path(side * 1.234, 0.018 + j * 0.101, 0.09)),
        0.49,
        graphite,
        14,
        4
      )
    labels.push([base, piece.count, digit])
  }
  const bend = add(-10, -48, -23)
  add(-23, -72, -40, bend)
  add(-28, -99, -48, bend + 1)
  const base = piece.count
  const thumbAt = (a, t, lift = 0) => {
    const y = 34 + t * 85
    const [x, z, r] = section(thumb, y)
    return [x + (r + lift) * cos(a), -y, z + (r + lift) * sin(a)]
  }
  grid(
    19,
    26,
    (u, t) => thumbAt(2 * PI * u, t),
    (u, t) => (t > 0.682 ? black : leather),
    { loop: true }
  )
  cord(
    Array.from({ length: 11 }, (_, j) => thumbAt(-1.33, j * 0.087, 0.1)),
    0.65,
    graphite,
    16,
    5
  )
  labels.push([base, piece.count, bend])
  const geometry = piece.finish()
  const at = geometry.attributes.position
  const bones = new Uint16Array(at.count * 4),
    weights = new Float32Array(at.count * 4)
  for (let i = 0; i < first; i++) weights[i * 4] = 1
  for (const [start, end, digit] of labels) {
    for (let i = start; i < end; i++) {
      const y = at.getY(i) * 1000
      let k = 0
      while (k < 2 && y < (joint[digit + k][1] + joint[digit + k + 1][1]) * 0.5) k++
      const md = digit + k
      const a = eased(0.5 + (joint[md][1] - y) / (k ? 13 : 21))
      const offset = i * 4
      bones[offset] = a < 1 ? parents[md] : md
      bones[offset + 1] = a > 0 && a < 1 ? md : 0
      weights[offset] = a === 1 ? 1 : 1 - a
      weights[offset + 1] = a === 1 ? 0 : a
    }
  }
  geometry.setAttribute('skinIndex', new T.Uint16BufferAttribute(bones, 4))
  geometry.setAttribute('skinWeight', new T.Float32BufferAttribute(weights, 4))
  return { geometry, parents, joint }
}
const shapes = new Map()
export function gloved(hand, s) {
  if (!shapes.has(s)) shapes.set(s, shape(s))
  const { geometry, parents, joint } = shapes.get(s)
  const bones = joint.map(() => new T.Bone())
  const inv = []
  for (let i = 0; i < bones.length; i++) {
    const j = bones[i],
      p = parents[i]
    j.name = (s < 0 ? 'Left' : 'Right') + ' glove ' + i
    j.position.fromArray(joint[i]).multiplyScalar(0.001)
    inv.push(new T.Matrix4().makeTranslation(-j.position.x, -j.position.y, -j.position.z))
    if (i) j.position.sub(new T.Vector3().fromArray(joint[p]).multiplyScalar(0.001))
    ;(i ? bones[p] : hand).add(j)
  }
  const mesh = new T.SkinnedMesh(geometry, cloth())
  mesh.name = s < 0 ? 'Left glove' : 'Right glove'
  mesh.userData.keep = true
  mesh.frustumCulled = false
  mesh.bind(new T.Skeleton(bones, inv), new T.Matrix4())
  hand.add(mesh)
  hand.userData.grip = (strength, index = strength, curl = 0) => {
    for (let i = 0; i < 4; i++) {
      const j = 1 + i * 3
      const v = i ? strength + (i - 1) * curl : index
      bones[j].rotation.set((1.5 - i) * 0.036 * (1 - v), 0, -s * (0.046 + (0.85 + i * 0.064) * v))
      bones[j + 1].rotation.z = -s * (0.054 + 1.28 * v)
      bones[j + 2].rotation.z = -s * (0.026 + 0.875 * v)
    }
    bones[13].rotation.set(-0.23 * strength, 0.27 * s * strength, -s * 0.096)
    bones[14].rotation.set(-0.416 * strength, 0, 0.122 * s * strength)
    bones[15].rotation.x = -0.194 * strength
  }
  hand.userData.grip(0.267)
}
