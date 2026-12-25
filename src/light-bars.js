import * as T from 'three'
// One optical insert per vehicle. Static positions, updated vertex colours
// only when an LED changes. No separate material or draw per element.
export function phaseAt(elapsed, position, reduced) {
  if (elapsed < 0) return 0
  const time = elapsed % 0.68
  if (time >= 0.362) return 0
  if (reduced) return 1
  return Math.min(1, Math.max(0, (time - position * 0.231) * 40))
}
export function lightBars(g, id, bend) {
  const p = [],
    index = [],
    parts = []
  for (const s of [-1, 1]) {
    const count = id ? 8 : 12
    for (let i = 0; i < count; i++) {
      const t = i / (count - 1)
      const start = p.length / 3
      const x = s * (id ? 0.656 + 0.146 * t : 0.55 + 0.324 * t)
      const y = id ? 0.634 : 0.661 + 0.005 * t * t
      const z = id ? 1.971 - (Math.abs(x) - 0.673) * 0.196 : 2.389 - 0.005 * t * t
      const w = id ? 0.0083 : 0.0121,
        h = id ? 0.0078 : 0.0063
      for (const v of [-1, 1])
        for (const k of [-1, 1])
          if (bend) p.push(...bend(s, t, k, v))
          else p.push(x + k * w + s * v * 0.0025, y + v * h, z - (id ? 0.192 * s * k * w : 0))
      index.push(start, start + 1, start + 3, start, start + 3, start + 2)
      parts.push({ s, t, start })
    }
  }
  const geometry = new T.BufferGeometry()
  const rgb = new T.Float32BufferAttribute(new Float32Array(p.length), 3).setUsage(T.DynamicDrawUsage)
  geometry.setAttribute('position', new T.Float32BufferAttribute(p, 3))
  geometry.setAttribute('color', rgb)
  geometry.setIndex(index)
  const m = new T.MeshBasicMaterial({ side: T.DoubleSide, vertexColors: true, toneMapped: false })
  const lens = new T.Mesh(geometry, m)
  lens.name = 'sweeping turn signal'
  lens.userData.keep = true
  g.add(lens)
  const amber = new T.Color(0xffb73a),
    idle = new T.Color(0x531924),
    value = new T.Color()
  let last = -1
  const set = (side, elapsed, reduced = false) => {
    const key = elapsed < 0 ? 0 : 1 + (side + 1) * 1000 + Math.round(elapsed * 120) + 400 * +reduced
    if (key === last) return
    last = key
    for (const q of parts) {
      const heat = q.s === side ? phaseAt(elapsed, q.t, reduced) : 0
      value.copy(idle).lerp(amber, heat)
      for (let i = 0; i < 4; i++) rgb.setXYZ(q.start + i, value.r, value.g * (i < 2 ? 0.74 : 1), value.b)
    }
    rgb.needsUpdate = true
  }
  set(0, -1)
  return set
}
