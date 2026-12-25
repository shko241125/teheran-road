import * as T from 'three'

// One texture shared across outfits and poses. Never let a late preview
// supersede a decoded original. Release storage on each dimension change
// so Three can allocate an appropriately sized mip chain.
export function portraitMap(url, small, colour, anisotropy, name) {
  const map = new T.Texture(new ImageData(new Uint8ClampedArray([...colour, 255]), 1, 1))
  map.colorSpace = T.SRGBColorSpace
  map.anisotropy = anisotropy
  map.needsUpdate = true
  let level = 0,
    inFlight = false,
    retried = false,
    timer
  async function load(src, detail) {
    const image = new Image()
    image.decoding = 'async'
    image.fetchPriority = 'high'
    image.src = src
    try {
      await image.decode()
    } catch {
      if (detail === 2 && level < 2 && !url.startsWith('data:')) {
        window.addEventListener('online', resume)
        if (!retried) {
          retried = true
          timer = setTimeout(resume, 3000)
        }
      }
      return
    } finally {
      if (detail === 2) inFlight = false
    }
    if (level >= detail) return
    level = detail
    map.dispose()
    map.image = image
    map.needsUpdate = true
    performance.mark(name + (detail === 1 ? '-small' : '-full'))
    if (level === 2) {
      clearTimeout(timer)
      window.removeEventListener('online', resume)
    }
  }
  function resume() {
    if (inFlight || level === 2) return
    clearTimeout(timer)
    inFlight = true
    load(url, 2)
  }
  load(small, 1)
  resume()
  return map
}
