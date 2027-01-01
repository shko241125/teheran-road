import * as T from 'three'
import { vehicleFit } from './vehicle-fit.js'

// Narrow reader for the ten validated, texture-free indexed GLBs. Keep their
// native vertex normals and ambient colours. Batching by function avoids a
// separate draw for every single screw, seat trim and lamp material.
export const rake = (-28 * Math.PI) / 180
export function decodeVehicle(buffer, fit) {
  const file = new DataView(buffer)
  const length = file.getUint32(12, true)
  if (file.getUint32(0, true) !== 0x46546c67 || file.getUint32(8, true) !== buffer.byteLength)
    throw Error('Incomplete vehicle')
  const data = JSON.parse(new TextDecoder().decode(new Uint8Array(buffer, 20, length)))
  const root = data.nodes[data.scenes[0].nodes[0]]
  if (root.name !== fit.key || data.scenes[0].name !== fit.key || root.rotation[1] !== 1)
    throw Error('Vehicle mismatch')
  function access(i, size, type) {
    const a = data.accessors[i],
      view = data.bufferViews[a.bufferView]
    if (view.byteStride || a.componentType !== type) throw Error('Unexpected vehicle format')
    const ArrayType = type === 5126 ? Float32Array : type === 5123 ? Uint16Array : Uint8Array
    return new ArrayType(buffer, 28 + length + (view.byteOffset || 0) + (a.byteOffset || 0), a.count * size)
  }
  const groups = new Map(),
    displays = []
  const wheels = []
  for (const idx of root.children) {
    const node = data.nodes[idx]
    if (node.name.startsWith('wheel_')) {
      wheels.push({ name: node.name, p: node.translation, mirror: !!node.rotation })
      if (wheels.length > 1) continue
    }
    for (const part of data.meshes[node.mesh].primitives) {
      const material = data.materials[part.material]
      const { name } = material
      const color = material.pbrMetallicRoughness.baseColorFactor
      const k = name.replace(/_\d+$/, '')
      const a = part.attributes
      const pos = access(a.POSITION, 3, 5126),
        norm = access(a.NORMAL, 3, 5126)
      let idx = access(part.indices, 1, 5123)
      const occlusion = a.COLOR_0 === undefined ? null : access(a.COLOR_0, 4, 5121)
      let bucket =
        node.name !== 'body'
          ? 'wheel'
          : k === 'steering_wheel'
            ? 'steering'
            : fit.bike && ['metal_2', 'metal_4', 'metal_6', 'display', 'interior'].includes(name)
              ? 'steering'
              : [
                    'headlight',
                    'tail_light',
                    'indicator',
                    'beacon_left',
                    'beacon_right',
                    'paint',
                    'glass',
                    'metal',
                    'sign',
                  ].includes(k)
                ? k
                : k === 'interior' || k === 'display'
                  ? 'interior'
                  : 'trim'
      // Brake calipers follow the knuckle, never the spinning rotor.
      if (node.name !== 'body' && k === 'livery') bucket = 'caliper'
      if (k === 'display' && pos.length > 12) bucket = 'mirrors'
      if (k === 'display' && pos.length === 12) displays.push(new T.Box3().setFromArray(pos))
      // The two rubber bar grips share a material with the scooter's
      // luggage rack. Split their triangles before pivoting the handlebars.
      if (fit.bike && k === 'rubber_plastic') {
        const bar = [],
          rest = []
        for (let i = 0; i < idx.length; i += 3) {
          const j = idx[i] * 3
          const dest = pos[j + 1] > 0.95 && pos[j + 2] < -0.1 && Math.abs(pos[j]) > 0.15 ? bar : rest
          dest.push(idx[i], idx[i + 1], idx[i + 2])
        }
        if (bar.length) {
          if (!groups.has('steering')) groups.set('steering', [])
          groups.get('steering').push({ pos, norm, idx: bar, occlusion, color })
          idx = rest
        }
      }
      if (!groups.has(bucket)) groups.set(bucket, [])
      groups.get(bucket).push({ pos, norm, idx, occlusion, color })
    }
  }
  const parts = {}
  for (const [key, items] of groups) {
    const size = items.reduce((s, m) => s + m.pos.length, 0)
    const positions = new Float32Array(size),
      normals = new Float32Array(size),
      colors = new Float32Array(size)
    const indices = new Uint16Array(items.reduce((s, m) => s + m.idx.length, 0))
    let off = 0,
      io = 0
    for (const { pos, norm, idx, occlusion, color } of items) {
      positions.set(pos, off)
      normals.set(norm, off)
      for (let i = 0; i < idx.length; i++) indices[io++] = idx[i] + off / 3
      for (let i = 0; i < pos.length; i++) {
        const value = occlusion ? occlusion[4 * Math.floor(i / 3) + (i % 3)] / 255 : 1
        colors[off + i] = value * (key === 'paint' ? 1 : color[i % 3])
      }
      off += pos.length
    }
    const geometry = new T.BufferGeometry()
    for (const [k, arr] of [
      ['position', positions],
      ['normal', normals],
      ['color', colors],
    ])
      geometry.setAttribute(k, new T.BufferAttribute(arr, 3))
    geometry.setIndex(new T.BufferAttribute(indices, 1))
    if (key === 'steering') {
      geometry.translate(...fit.hub.map((x) => -x))
      if (!fit.bike) geometry.rotateX(-rake)
    }
    if (key === 'mirrors') {
      const uv = new Float32Array((size / 3) * 2)
      const zones = [[], [], []]
      for (let v = 0; v < size / 3; v++) {
        const x = positions[3 * v]
        zones[Math.abs(x) < 0.19 ? 1 : x < 0 ? 0 : 2].push(v)
      }
      for (const [zone, indices] of zones.entries()) {
        if (!indices.length) continue
        const xs = indices.map((v) => positions[3 * v]),
          ys = indices.map((v) => positions[3 * v + 1])
        const left = Math.min(...xs),
          bottom = Math.min(...ys)
        for (const v of indices) {
          const u = (positions[3 * v] - left) / Math.max(0.001, Math.max(...xs) - left)
          uv[v * 2] = zone === 1 ? 1 - u : 1 - (zone === 2 ? 0.44 : 0) - u * 0.56
          uv[v * 2 + 1] = (positions[3 * v + 1] - bottom) / Math.max(0.001, Math.max(...ys) - bottom)
        }
      }
      geometry.setAttribute('uv', new T.BufferAttribute(uv, 2))
      if (fit.bike) geometry.translate(...fit.hub.map((x) => -x))
    }
    parts[key] = geometry
  }
  if (!parts.paint || !parts.steering || !parts.wheel || wheels.length !== (fit.bike ? 2 : 4))
    throw Error('Missing vehicle parts')
  return { parts, wheels, displays }
}
const cache = new Map()
async function fetchModel(fit) {
  const packed = document.getElementById('vehicle-' + fit.key)
  if (packed) {
    const text = packed.textContent
    const zipped = Uint8Array.fromBase64
      ? Uint8Array.fromBase64(text)
      : Uint8Array.from(atob(text), (ch) => ch.charCodeAt(0))
    return new Response(
      new Blob([zipped]).stream().pipeThrough(new DecompressionStream('gzip'))
    ).arrayBuffer()
  }
  const ctrl = new AbortController(),
    timer = setTimeout(() => ctrl.abort(), 20000)
  try {
    const response = await fetch('vehicles/' + fit.key + '.glb?v=46', { signal: ctrl.signal })
    if (!response.ok) throw Error('Vehicle HTTP ' + response.status)
    return await response.arrayBuffer()
  } finally {
    clearTimeout(timer)
  }
}
export function vehicleParts(id) {
  if (!cache.has(id)) {
    const fit = vehicleFit[id]
    cache.set(
      id,
      fetchModel(fit)
        .then((buf) => decodeVehicle(buf, fit))
        .catch((err) => {
          cache.delete(id)
          throw err
        })
    )
  }
  return cache.get(id)
}
