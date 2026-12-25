import { steelStack } from './steel-plan.js'
import { glassStack } from './glass-plan.js'
import details from '../data/details.json' with { type: 'json' }
// All locations below are metres in the same projected axes as the road.
// The playable sidewalk uses the original building outlines. Tower stacks
// above each podium describe architecture, never new collision volumes.
export const names = new Map([
  [74056379, 'Trade'],
  [74056387, 'Atrium'],
  [74056390, 'Intercontinental'],
  [837196099, 'Library'],
  [837196098, 'Parnas'],
  [85032873, 'Glass'],
  [840263996, 'Steel east'],
  [466291216, 'Steel west'],
  [1078788202, 'Dongbu'],
  [1078788207, 'Seolleung'],
  [804791463, 'Seolleung north'],
  [1431190867, 'Seolleung west'],
  [836753661, 'East'],
  [836753662, 'West'],
  [562011101, 'GS'],
  [117823787, 'GFC'],
])
// Styles: silver blue, folded glass, green steel, half-mirror, granite,
// silver fins, night crown, clear lobby, dark core, media, limestone.
export const block = (x, z, w, d, a = 0) => {
  const c = Math.cos(a),
    s = Math.sin(a)
  return [
    [-1, -1],
    [1, -1],
    [1, 1],
    [-1, 1],
    [-1, -1],
  ].map(([u, v]) => [x + (w * c * u + d * s * v) / 2, z + (d * c * v - w * s * u) / 2])
}
const part = (id) => details.parts.find((v) => v[0] === id)[2]
export function stacks(b) {
  const { p, h, x, z } = b
  const layers = []
  const add = (path, low, high, kind, floor = 3.91, narrow = 0) =>
    layers.push({ p: path, low, high, kind, floor, narrow })
  const cap = (size, top = 3) => add(block(x, z, b.w * size, b.d * size), h, h + top, 8, 2.4)
  const base = (level = 7) => add(p, 0, level, 7, level / 2)
  switch (b.id) {
    case 74056379:
      for (const [id, t, path] of details.parts) {
        if (id !== 380067752 && id !== 380067758 && (id < 637098865 || id > 637098877) && id !== 637322920)
          continue
        const high = Number(t.height)
        const core = id >= 637098871 && id !== 637098873 && id !== 637098874
        add(path, Number(t.min_height || 0), high, core ? 8 : 0, 228 / 54)
      }
      break
    case 74056387:
      base(9.3)
      // Chamfer the backing behind the bent screen to avoid the original
      // sharp map corner protruding through the media surface.
      const rim = [
        p[0],
        p[1],
        [229, 2450.27],
        [225.44, 2449.66],
        [223.14, 2446.45],
        [222.88, 2443.68],
        ...p.slice(3),
      ]
      add(rim, 9.3, 32.6, 8)
      add(block(250.3, 2437, 58.2, 21.9, -0.066), 32.6, 34.5, 6)
      break
    case 74056390:
      base(8)
      add(p, 8, 20, 10)
      add(part(924182862), 20, h, 4, (h - 20) / 29)
      add(block(166.2, 2334, 18, 57, -0.063), h, h + 3.3, 6)
      break
    case 837196099:
      base(9)
      add(p, 9, 17.2, 4)
      add(block(x, z, 42, 51, -0.068), 17.2, 21.1, 7)
      break
    case 837196098:
      base(11)
      add(part(927603580), 11, 180, 1, 4.61)
      add(part(927603581), 5, 80, 7, 4)
      add(part(927603580), 180, 183.48, 6)
      break
    case 85032873:
      return glassStack(b)
    case 840263996:
    case 466291216:
      return steelStack(b)
    case 1078788202:
      base(9)
      add(p, 9, h - 17, 3, 4)
      add(p, h - 17, h - 2, 3, 4, 0.23)
      add(block(x, z, 32, 55), h - 2, h, 6)
      break
    case 1078788207:
    case 804791463:
    case 1431190867:
      base(7)
      add(p, 7, h, b.id === 804791463 ? 5 : 4, 3.48)
      cap(0.36)
      break
    case 836753661:
    case 836753662: {
      // Retain every surveyed turn at the pavement. Above the lobby the
      // three groups of fins step up separately, following the four
      // structural corners rather than the bounding box of the building.
      const corners = b.id === 836753661 ? [p[0], p[1], p[3], p[4], p[0]] : [p[0], p[1], p[4], p[7], p[0]]
      const fins = []
      for (let i = 0; i < 4; i++) {
        const [ax, az] = corners[i],
          dx = corners[i + 1][0] - ax,
          dz = corners[i + 1][1] - az
        for (let j = 0; j < 3; j++)
          for (const edge of [0, 1]) {
            const u = (j + edge) / 3,
              v = (0.14 + j * 0.36) / Math.hypot(dx, dz)
            fins.push([ax + u * dx - v * dz, az + u * dz + v * dx])
          }
      }
      fins.push(fins[0])
      add(p, 0, 13.5, 19, 4.5)
      add(fins, 13.5, h - 6.5, 5, (h - 20) / (b.levels - 3))
      add(fins, h - 6.5, h - 1.95, 6, 4.55)
      add(block(x, z, 45, 43, -0.019), h - 1.95, h, 8, 1.95)
      break
    }
    case 562011101: {
      base(10)
      add(p, 10, 23, 8)
      const tower = block(130, 154, 62, 33, -0.024)
      add(tower, 23, 92, 8, 4.11)
      add(tower, 92, 95, 6)
      add(tower, 95, 157, 3, 4.1, 0.42)
      add(block(130, 154, 35.96, 19, -0.024), 157, h, 6)
      add(block(114, 104, 30, 66, -0.024), 23, 85, 4, 4.12)
      break
    }
    case 117823787:
      base(13)
      add(p, 13, 195, 1, 4.36)
      add(p, 195, h, 6)
      add(block(x + 4, z, 37, 48, -0.011), h, h + 2, 8)
      break
  }
  return layers
}
export function facadeSeed(id, seed, year = 0) {
  const tags = details.facades[id]
  const age = parseInt(tags?.start_date) || year || NaN
  const glass = tags?.['building:material'] === 'glass'
  if (!Number.isFinite(age) && !glass) return seed
  const type = glass ? 0.21 : age <= 1992 ? 0.84 : age <= 2008 ? 0.58 : 0.25
  return (Math.floor(seed * 38) + type + 0.156 * (seed - 0.5)) / 38
}
