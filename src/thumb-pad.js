import { thumbVector, directionLatch, thumbCommands, thumbMode } from './thumb.js'

// The pad owns exactly one contact. Other contacts remain available for
// an action button, an orbit gesture, or an accessibility control.
export function thumbPad({ game, heading, ready, pulse, reset }) {
  const surface = document.getElementById('stick')
  const toggle = document.getElementById('inputMode')
  const zone = matchMedia('(pointer:coarse), (max-width:820px)')
  const pref = 'nightline-controls'
  const classList = document.body.classList
  let selected = 'stick'
  try {
    if (localStorage.getItem(pref) === 'buttons') selected = 'buttons'
  } catch {}
  const query = new URLSearchParams(location.search).get('controls')
  if (['stick', 'buttons'].includes(query)) selected = query
  let contact = null,
    point = null,
    axis = 0,
    azimuth = 0,
    mode = '',
    box = null
  function cancel() {
    if (contact === null) return
    const id = contact
    contact = point = null
    axis = 0
    surface.classList.remove('moving')
    for (const p of ['--sx', '--sy', '--fill', '--heading']) surface.style.removeProperty(p)
    if (surface.hasPointerCapture(id)) surface.releasePointerCapture(id)
  }
  function enable() {
    cancel()
    const active = selected === 'stick' && zone.matches
    classList.toggle('stickMode', active)
    toggle.hidden = !zone.matches
    toggle.setAttribute('aria-pressed', String(active))
    toggle.textContent = active ? '터치 · 원형 스틱' : '터치 · 방향 버튼'
    toggle.setAttribute('aria-label', active ? '방향 버튼으로 변경' : '원형 스틱으로 변경')
  }
  toggle.onclick = () => {
    reset()
    selected = selected === 'stick' ? 'buttons' : 'stick'
    try {
      localStorage.setItem(pref, selected)
    } catch {}
    enable()
    guide()
  }
  const buttons =
    '주행 중 왼쪽 화살표를 톡 누르면 한 차로 이동합니다. 길게 누르면 직접 회전합니다. 도보 중 좌우 버튼을 연달아 두 번 누르면 피합니다.'
  function guide() {
    if (!zone.matches) return
    const g = document.querySelector('#stickGuide span')
    g.textContent =
      selected === 'stick'
        ? '위로 밀어 가속, 아래로 당겨 감속·후진. 원의 가장자리로 갈수록 빨라집니다. 도보에서는 가고 싶은 방향으로 미세요.'
        : buttons
  }
  enable()
  zone.addEventListener('change', () => {
    reset()
    enable()
  })
  function move(e) {
    if (contact !== e.pointerId) return
    e.preventDefault()
    point = thumbVector(
      (2 * (e.clientX - box.left)) / box.width - 1,
      1 - (2 * (e.clientY - box.top)) / box.height
    )
    const next = directionLatch(point.x, axis)
    if (
      next &&
      axis !== next &&
      (mode === 'guide' || mode === 'paper' || (mode === 'drive' && Math.abs(point.turn) > 0.677))
    )
      pulse(next > 0 ? 'KeyD' : 'KeyA')
    axis = next
    const r = 0.332 * box.width
    surface.style.setProperty('--sx', (point.x * r).toFixed(2) + 'px')
    surface.style.setProperty('--sy', (-point.y * r).toFixed(2) + 'px')
    surface.style.setProperty('--fill', String(Math.round(point.power * 100)))
    surface.style.setProperty('--heading', Math.atan2(point.x, point.y) + 'rad')
  }
  surface.onpointerdown = (e) => {
    if (contact !== null || !ready() || e.button !== 0) return
    box = surface.getBoundingClientRect()
    if (
      !box.width ||
      Math.hypot(
        (2 * (e.clientX - box.left)) / box.width - 1,
        1 - (2 * (e.clientY - box.top)) / box.height
      ) > 1.015
    )
      return
    mode = thumbMode(game)
    azimuth = heading()
    contact = e.pointerId
    surface.setPointerCapture(contact)
    surface.classList.add('moving')
    move(e)
  }
  surface.onpointermove = move
  surface.onlostpointercapture =
    surface.onpointercancel =
    surface.onpointerup =
      (e) => {
        if (e.pointerId === contact) cancel()
      }
  return {
    get active() {
      return selected === 'stick' && zone.matches
    },
    get camera() {
      return point && mode === 'walk' ? azimuth : null
    },
    cancel,
    guide,
    read() {
      if (!point) return null
      const next = thumbMode(game)
      if (!ready() || !zone.matches) {
        cancel()
        return null
      }
      if (next !== mode) {
        // Retain a held direction while transitioning from guided motion.
        if ((mode === 'trail' && next === 'walk') || (mode === 'guide' && next === 'drive')) {
          mode = next
          azimuth = heading()
        } else {
          cancel()
          return null
        }
      }
      return thumbCommands(point, mode, azimuth, axis)
    },
  }
}
