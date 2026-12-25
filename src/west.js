import { restorePaths } from './unpack-map.js'
import { arrival } from './arrival.js'

// Validate the entire payload before changing any live arrays. Leave
// precise road, transit and Samseong collision data intact on failure.
export async function decodeWest(seed, bytes) {
  const { count, total, version } = seed.west
  if (bytes.byteLength !== seed.west.bytes || count + seed.buildings.length !== total)
    throw Error('Wrong district size')
  if (globalThis.crypto?.subtle) {
    const stamp = await globalThis.crypto.subtle.digest('SHA-256', bytes)
    if (Array.from(new Uint8Array(stamp), (b) => b.toString(16).padStart(2, '0')).join('') !== version)
      throw Error('Wrong district revision')
  }
  const pack = JSON.parse(new TextDecoder().decode(bytes))
  if (
    !Array.isArray(pack) ||
    pack.length !== 4 ||
    typeof pack[3] !== 'string' ||
    pack[0] !== count ||
    !Array.isArray(pack[1]) ||
    typeof pack[2] !== 'string'
  )
    throw Error('Wrong district header')
  const rows = restorePaths(pack)
  const used = new Set(seed.buildings.map((b) => b[0]))
  for (const [id, t, p] of rows) {
    if (
      used.has(id) ||
      !Number.isSafeInteger(id) ||
      !t ||
      typeof t !== 'object' ||
      Array.isArray(t) ||
      !Array.isArray(p) ||
      p.length < 3 ||
      p.some(([z, x]) => !Number.isFinite(z + x) || Math.abs(z) > 10000 || Math.abs(x) > 4000)
    )
      throw Error('Malformed footprint')
    used.add(id)
  }
  return rows
}
export function westSurvey(seed, install) {
  let retryAt = 0
  const slices = []
  // Budget work by elapsed CPU time. A frame callback also progresses
  // while simulation is paused in a menu or waiting at a road boundary.
  function assemble(rows) {
    const parts = install(rows)
    return new Promise((done, fail) => {
      function slice() {
        try {
          const start = performance.now()
          let item, step
          do {
            item = parts.next()
            if (!item.done) step = item.value
          } while (!item.done && performance.now() - start < 3)
          slices.push([step || 'complete', Math.round((performance.now() - start) * 100) / 100])
          if (item.done) done(true)
          else requestAnimationFrame(slice)
        } catch (e) {
          fail(e)
        }
      }
      requestAnimationFrame(slice)
    })
  }
  let ready = !seed.west,
    applying
  const transport = arrival(async (attempt) => {
    if (!seed.west) return true
    clearTimeout(retryAt)
    const url = seed.west.url
    const stop = new AbortController()
    const timer = setTimeout(() => stop.abort(), 9600)
    try {
      const response = await fetch(url, { cache: attempt ? 'reload' : 'default', signal: stop.signal })
      if (!response.ok) throw Error('Unavailable district')
      return await decodeWest(seed, await response.arrayBuffer())
    } finally {
      clearTimeout(timer)
    }
  })
  let failures = 0
  function request() {
    if (ready) return Promise.resolve(true)
    if (applying) return applying
    applying = transport
      .request()
      .then((data) => assemble(data))
      .then(() => {
        ready = true
        clearTimeout(retryAt)
        window.removeEventListener('online', warm)
        return true
      })
      .finally(() => {
        applying = undefined
      })
    return applying
  }
  function warm() {
    if (!seed.west) return
    window.addEventListener('online', warm)
    request().catch(() => {
      if (++failures <= 2) retryAt = setTimeout(warm, failures * 3100)
    })
  }
  return {
    get current() {
      return ready
    },
    request,
    warm,
    slices,
    status: () => (ready ? 'ready' : applying ? 'loading' : transport.status()),
  }
}
