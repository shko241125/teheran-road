// Read the garage scene in tiles of the current drawing buffer. A photo
// never resizes the WebGL canvas, changes a saved setting or copies a HUD.
export function frameSize(w, h, bw, bh) {
  const scale = Math.min(2160 / Math.max(w, h), Math.sqrt(3000000 / (w * h)), (bw * 3) / w, (bh * 3) / h)
  return [Math.max(1, Math.floor(w * scale)), Math.max(1, Math.floor(h * scale))]
}
function expose(renderer, room, rect) {
  const { scene, camera } = room
  const surface = renderer.domElement,
    bw = surface.width,
    bh = surface.height
  const [width, height] = frameSize(rect.width, rect.height, bw, bh)
  const image = document.createElement('canvas')
  image.width = width
  image.height = height
  const ctx = image.getContext('2d', { alpha: false })
  const aspect = camera.aspect
  try {
    const ratio = renderer.getPixelRatio()
    for (let y = 0; y < height; y += bh) {
      for (let x = 0; x < width; x += bw) {
        const w = Math.min(width - x, bw),
          h = Math.min(height - y, bh)
        // Last tiles cover only the remaining crop. A whole final buffer
        // would make the GPU upload meshes outside the visible photograph.
        renderer.setViewport(0, (bh - h) / ratio, w / ratio, h / ratio)
        camera.setViewOffset(width, height, x, y, w, h)
        renderer.render(scene, camera)
        ctx.drawImage(surface, 0, 0, w, h, x, y, w, h)
      }
    }
    if (renderer.getContext().isContextLost()) throw Error('No graphics context')
    return image
  } finally {
    camera.aspect = aspect
    camera.clearViewOffset()
    renderer.setViewport(0, innerHeight - rect.bottom, rect.width, rect.height)
    renderer.info.reset()
    renderer.render(scene, camera)
  }
}

export function inspection() {
  const $ = (id) => document.getElementById(id)
  const hold = $('poseHold'),
    rate = $('poseRate'),
    step = $('poseStep')
  const shot = $('photoTake'),
    panel = $('photoSheet'),
    print = $('printShot'),
    save = $('photoSave'),
    hint = $('photoStatus')
  const speeds = [1, 0.5, 0.25]
  let paused = false,
    tempo = 0,
    steps = 0,
    request = false,
    serial = 0,
    link = ''
  function refresh() {
    const label = paused ? '동작 재생' : '동작 정지'
    hold.setAttribute('aria-pressed', String(paused))
    hold.setAttribute('aria-label', label)
    hold.title = label + ' (P)'
    rate.textContent = speeds[tempo] + '×'
    rate.setAttribute('aria-label', '재생 속도 ' + speeds[tempo] + '배')
    rate.dataset.slow = String(tempo !== 0)
  }
  function clear() {
    serial++
    if (link) URL.revokeObjectURL(link)
    link = ''
    save.removeAttribute('href')
    print.removeAttribute('src')
    save.hidden = print.hidden = true
  }
  panel.onclose = () => {
    if (!panel.open) clear()
  }
  $('photoClose').onclick = () => panel.close()
  function switchPlay() {
    paused = !paused
    steps = 0
    refresh()
  }
  function switchRate() {
    tempo = (tempo + 1) % speeds.length
    refresh()
  }
  function advance() {
    paused = true
    steps++
    refresh()
  }
  function take() {
    request = true
  }
  hold.onclick = switchPlay
  step.onclick = advance
  rate.onclick = switchRate
  shot.onclick = take
  const hotkeys = { KeyP: switchPlay, KeyL: switchRate, Period: advance, KeyF: take }
  return {
    get reviewing() {
      return panel.open
    },
    reset() {
      paused = request = false
      tempo = steps = 0
      if (panel.open) panel.close()
      refresh()
    },
    control(k) {
      if (panel.open) {
        if (k === 'Escape') panel.close()
        return true
      }
      if (!Object.hasOwn(hotkeys, k)) return false
      hotkeys[k]()
      return true
    },
    tick(dt) {
      if (panel.open) return 0
      // A step and a photo can arrive before the next animation frame.
      // Consume steps in order and capture the final requested pose.
      if (steps) {
        steps--
        return 1 / 30
      }
      return request || paused ? 0 : dt * speeds[tempo]
    },
    capture(renderer, room, rect, name) {
      if (!request || steps || panel.open) return
      request = false
      clear()
      const token = serial
      hint.textContent = '사진 준비 중'
      panel.showModal()
      const fail = () => {
        if (token === serial) hint.textContent = '사진을 만들지 못했습니다. 창을 닫고 다시 시도해 주세요.'
      }
      try {
        const image = expose(renderer, room, rect)
        const size = image.width + ' × ' + image.height
        image.toBlob(
          (blob) => {
            if (!panel.open || token !== serial) return
            if (!blob) return fail()
            link = URL.createObjectURL(blob)
            print.onerror = fail
            print.onload = () => {
              if (!panel.open || token !== serial) return
              save.href = link
              save.download = 'Nightline-' + name + '.jpg'
              hint.textContent = size
              save.hidden = print.hidden = false
            }
            print.src = link
          },
          'image/jpeg',
          0.957
        )
      } catch {
        fail()
      }
    },
  }
}
