import * as T from 'three'
import { rootDepth } from './hairline.js'
import { clamp } from './sim.js'
import { smooth, peaked, scale, profile, sample, seamZ, physicalX, vertical } from './cranium.js'
export function construct() {
  const pos = [],
    uv = [],
    ind = [],
    info = []
  const nx = 184,
    rings = [1176]
  // Allocate most of the surface to the main facial plane. Separate rows
  // on the inner edges of the lips let the mandible move under the cheek.
  for (const [end, count] of [
    [1173, 2],
    [1168, 2],
    [1140, 6],
    [1010, 15],
    [951, 17],
    [943, 4],
    [941, 2],
    [939, 2],
    [936, 1],
    [890, 14],
    [817, 14],
    [782, 14],
    [705, 14],
    [621, 13],
    [517, 24],
    [423, 14],
    [255, 15],
    [80, 11],
    [-73, 15],
  ]) {
    const first = rings.at(-1)
    for (let i = 1; i <= count; i++) rings.push(first + ((end - first) * i) / count)
  }
  const meridians = Array.from({ length: nx + 1 }, (_, i) => {
    const a0 = (i / nx - 0.5) * Math.PI * 2
    const angle = a0 - 0.54 * Math.sin(a0)
    return { sa: Math.sin(angle), ca: Math.cos(angle), hairline: rootDepth(angle) }
  })
  for (const [j, py] of rings.entries()) {
    const [width, f, b] = profile(py)
    for (let i = 0; i <= nx; i++) {
      const { sa, ca, hairline } = meridians[i]
      const x = width * scale * sa
      const seam = seamZ(py)
      const lip = smooth(clamp((22.6 - Math.abs(x)) / 6.8, 0, 1)) * smooth(clamp(ca * 1.4, 0, 1))
      const inner = smooth(clamp(1 - Math.abs(py - 940.5) / 2.5, 0, 1)) * lip
      const z = ca > 0 ? sample(x, py, width, f) + 1.48 * inner : seam + (b - seam) * -ca
      const y =
        vertical(py) +
        (1.56 * Math.sin(0.45 * (Math.abs(x) - 3.5)) - 0.085 * x) * lip * peaked(0, (py - 940) / 24) * scale
      const u = 634 - width * sa * 0.993
      pos.push(physicalX(x, py) * 0.001, y * 0.001, z * 0.001)
      // Roll the source photo into the jaw before its painted cast
      // shadow. The actual underside receives scene lighting.
      const albedoH = py - 54 * smooth(clamp((py - 1070) / 132, 0, 1))
      uv.push(u / 1254, 1 - clamp(albedoH / 1254, 0.002, 0.998))
      info.push(ca, py, inner, hairline)
      if (j && i) {
        const a = j * (nx + 1) + i
        ind.push(a - nx - 2, a - 1, a, a, a - nx - 1, a - nx - 2)
      }
    }
  }
  const g = new T.BufferGeometry()
  g.setAttribute('position', new T.Float32BufferAttribute(pos, 3))
  g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2))
  g.setAttribute('land', new T.Float32BufferAttribute(info, 4))
  g.sheets = [{ vertex: 0, offset: 0, n: nx, m: rings.length - 1, reverse: true, chin: rings }]
  g.setIndex(ind)
  g.computeVertexNormals()
  sculpt(g)
  return g
}
// Brow tension, breath and two lip shapes share the same face topology.
// Compute the corresponding surface normals once, not per frame. Displacements
// are in millimetres. The eyelid seam and hairline stay anchored.
export function sculpt(g) {
  const neutral = g.attributes.position.array
  const rest = g.attributes.normal
  g.morphTargetsRelative = true
  g.morphAttributes.position = []
  g.morphAttributes.normal = []
  for (const mode of ['focus', 'relief', 'breath', 'round', 'spread']) {
    const relief = mode === 'relief'
    const pose = neutral.slice()
    for (let i = 0; i < pose.length; i += 3) {
      const x = neutral[i] * 1000,
        y = neutral[i + 1] * 1000,
        z = neutral[i + 2] * 1000,
        u = Math.abs(x),
        s = Math.sign(x)
      const front = smooth(clamp((-z - 23) / 43, 0, 1))
      if (mode === 'round' || mode === 'spread') {
        const h = g.attributes.land.getY(i / 3)
        if (h < 826 || h > 1060 || u > 45 || front < 0.001) continue
        // Lip corners travel towards the philtrum on rounded vowels. A
        // short ridge projects ahead of the jaw and rolls into each cheek.
        // Keep the wet seam free to fold behind the fixed upper incisors.
        const reach = smooth(clamp((45 - u) / 19, 0, 1))
        const height = smooth(clamp(1 - Math.abs(h - 941) / 111, 0, 1))
        const rim = reach * height * front
        const side = smooth(clamp(u / 22, 0, 1))
        const core = peaked(u / 22, (h - 941) / 48)
        const lining = g.attributes.land.getZ(i / 3)
        if (mode === 'round') {
          pose[i] -= s * 4.68 * side * rim * 0.001
          pose[i + 1] += (0.041 * (941 - h) * core - 0.8 * side) * rim * 0.001
          pose[i + 2] -= (2.62 + 1.84 * core - 2.65 * lining) * rim * 0.001
        } else {
          pose[i] += s * 3.25 * side * rim * 0.001
          pose[i + 1] += (1.33 * side - 0.026 * (941 - h) * core) * rim * 0.001
          pose[i + 2] += (0.16 + 0.83 * side) * rim * 0.001
        }
        continue
      }
      if (mode === 'breath') {
        const h = g.attributes.land.getY(i / 3)
        const centre = smooth(clamp((23.8 - u) / 11.1, 0, 1))
        const lower = smooth(clamp((h - 939) / 3, 0, 1))
        // Consecutive contours at the lip seam separate. Chin and lower
        // jaw move together, with the hinge just in front of the ear.
        const jaw = smooth(clamp((h - 944) / 89, 0, 1)) * (0.39 + 0.61 * front)
        const lip = centre * peaked(0, (h - 941) / 48) * front
        pose[i] -= s * lip * 0.00063
        pose[i + 1] += (lip * (0.84 - 6.54 * lower) - 3.87 * jaw) * 0.001
        // Move the lining behind a fixed dental arch. Leave the
        // vermilion ridges in front of it through every open syllable.
        const lining = g.attributes.land.getZ(i / 3)
        pose[i + 2] += (jaw * 1.83 - lip * 0.68 + 8.29 * lining * centre) * 0.001
        continue
      }
      const corner = peaked((u - 21) / 12, (y + 71) / 11.5)
      const mouth = peaked(u / 18, (y + 71.5) / 7)
      const jaw = peaked(u / 34, (y + 92) / 19)
      const apple = peaked((u - 36) / 18, (y + 32) / 16)
      const brow = peaked((u - 18) / 18, (y - 17.5) / 8.2)
      const arch = peaked((u - 38) / 16, (y - 24) / 8.3)
      const ala = peaked((u - 11.2) / 7.7, (y + 43) / 9)
      const temple = peaked((u - 47) / 12, (y + 3) / 13)
      const dx = relief
        ? 3.45 * corner + 0.82 * apple + 0.49 * ala
        : -2.22 * brow - 0.62 * corner - 0.83 * arch
      const dy = relief
        ? (3.61 + 0.016 * x) * corner +
          1.2 * mouth +
          2.92 * apple +
          0.84 * arch +
          1.43 * temple +
          0.77 * ala
        : -3.43 * brow + 0.67 * arch - 1.65 * corner + 0.4 * jaw - 0.43 * temple
      const dz = relief
        ? 2.69 * corner - 0.84 * mouth - 1.83 * apple + 0.72 * jaw
        : -1.11 * brow - 0.71 * mouth - 0.87 * arch
      pose[i] += dx * s * front * 0.001
      pose[i + 1] += dy * front * 0.001
      pose[i + 2] += dz * front * 0.001
    }
    const m = new T.BufferGeometry()
    m.setAttribute('position', new T.BufferAttribute(pose, 3))
    m.setIndex(g.index)
    m.computeVertexNormals()
    const n = m.attributes.normal.array
    for (let i = 0; i < pose.length; i++) {
      pose[i] -= neutral[i]
      n[i] -= rest.array[i]
    }
    g.morphAttributes.position.push(new T.BufferAttribute(pose, 3))
    g.morphAttributes.normal.push(new T.BufferAttribute(n, 3))
  }
}
