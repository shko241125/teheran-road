import { pickRoof, drawRoofs, roofTint, roofSummary, roofTitle } from './roof-map.js'
import { atriumPit, stairLine, forecourt, dais } from './square-plan.js'
import { anchor, gridReady, loadGrid } from './wayfinding.js'
import { updateTrip } from './trip.js'
import { streetSites } from './transit-layout.js'
import { segments } from './road-index.js'
import { names } from './junctions.js'
import { roads, buildings, center, stations, parks, crossings } from './world.js'
import { alleys } from './alley.js'
import { onWheels } from './story-stops.js'

import { trace, lamps, screens } from './episode.js'
import { clamp } from './sim.js'
const buffer = document.createElement('canvas')
const density = matchMedia('(pointer:coarse)').matches ? 1 : 2
buffer.width = 3450 * density
buffer.height = 1050 * density
const brush = buffer.getContext('2d')
brush.setTransform(0, -density, density, 0, 360 * density, 520 * density)
function path(c, p) {
  c.beginPath()
  for (let [x, z] of p) c.lineTo(x, z)
}
export function refreshMap() {
  brush.fillStyle = '#171f30'
  brush.fillRect(-530, -380, 1080, 3500)
  for (const outline of parks) {
    path(brush, outline)
    brush.fillStyle = '#203c42'
    brush.fill()
  }
  for (const b of buildings) {
    path(brush, b.p)
    brush.fillStyle = b.h > 98 ? '#3e5772' : b.h > 40 ? '#31435b' : '#25334b'
    brush.fill()
  }
  for (const { p, t } of roads) {
    const width = { trunk: 15, primary: 14, secondary: 12, tertiary: 9, residential: 5, service: 3 }[
      t.highway
    ]
    if (!width) continue
    path(brush, p)
    brush.lineWidth = width
    brush.lineJoin = 'round'
    brush.strokeStyle = width > 6 ? '#5b6a82' : '#414f67'
    brush.stroke()
  }
  for (const [p, fill] of [
    [forecourt, '#415264'],
    [dais, '#917c60'],
    [atriumPit, '#244952'],
  ]) {
    path(brush, p)
    brush.fillStyle = fill
    brush.fill()
    brush.lineWidth = 0.92
    brush.strokeStyle = '#6d969e'
    brush.stroke()
  }
  path(brush, stairLine)
  brush.strokeStyle = '#bce2d2'
  brush.lineWidth = 2.15
  brush.setLineDash([0.62, 0.82])
  brush.stroke()
  brush.setLineDash([])
  const route = []
  for (let z = -330; z <= 3000; z += 12) route.push([center(z), z])
  path(brush, route)
  brush.lineWidth = 31
  brush.strokeStyle = '#62728a'
  brush.stroke()
}
refreshMap()
function transform(c, x, z, a, k) {
  c.translate(x, z)
  c.rotate(-a)
  c.scale(k, k)
}
function diamond(c, x, z, k) {
  c.save()
  c.translate(x, z)
  c.rotate(Math.PI / 4)
  c.fillStyle = '#caff4c'
  c.strokeStyle = '#16202f'
  c.lineWidth = 3
  c.fillRect(-k, -k, 2 * k, 2 * k)
  c.strokeRect(-k, -k, 2 * k, 2 * k)
  c.restore()
}
const view = { x: 54, z: 1305, zoom: 1, k: 0.38 }
const fonts = ' "Pretendard Variable",ui,"Apple SD Gothic Neo",sans-serif'
const roadLabels = segments.filter((s) => s.name && s.l > 12).sort((a, b) => b.l - a.l)
function label(c, text, x, y, fg = '#fff', bg = '#101c30e8', size = 25) {
  c.font = '800 ' + size + 'px' + fonts
  const width = c.measureText(text).width + 24
  c.fillStyle = bg
  c.beginPath()
  c.roundRect(x - width / 2, y - size * 0.8, width, size * 1.64, 9)
  c.fill()
  c.textAlign = 'center'
  c.textBaseline = 'middle'
  c.fillStyle = fg
  c.fillText(text, x, y + 1)
}
function mapLabels(c, w, h, x, z, k, g) {
  const project = (a, b) => [w * 0.5 + (b - z) * k, h * 0.5 + (x - a) * k]
  c.save()
  const compact = w < 1000
  const occupied = []
  function free(x, y, w, h) {
    if (
      x < w * 0.5 + 5 ||
      x > c.canvas.width - w * 0.5 - 5 ||
      y < h * 0.5 + 6 ||
      y > c.canvas.height - h * 0.5 - 5
    )
      return false
    if (occupied.some((r) => Math.abs(r.x - x) < (r.w + w) * 0.5 && Math.abs(r.y - y) < (r.h + h) * 0.5))
      return false
    occupied.push({ x, y, w, h })
    return true
  }
  const [px, py] = project(g.x, g.z)
  occupied.push(
    { x: px, y: py, w: 69, h: 54 },
    { x: 119, y: h - 52, w: 220, h: 110 },
    { x: w - 65, y: 81, w: 123, h: 150 }
  )
  if (view.roofs) {
    occupied.push({ x: 210, y: 49, w: 460, h: 100 }, { x: w - 66, y: h - 103, w: 123, h: 224 })
    if (view.selected) {
      const b = view.selected
      const [a, y] = project(b.x, b.z)
      const title = roofTitle(b)
      const caption =
        (title.length > 14 ? title.slice(0, 13) + '…' : title) + '   ' + Number(b.h.toFixed(1)) + ' m'
      c.font = '800 25px' + fonts
      const width = c.measureText(caption).width + 30
      const left = clamp(a, width * 0.5 + 7, w - width * 0.5 - 7)
      if (a >= 0 && a <= w && y >= 0 && y <= h) {
        const offset = b.w * k * 0.5 + 33
        for (const top of [y - offset, y + offset, y - 47, y + 47]) {
          if (!free(left, top, width, 53)) continue
          label(c, caption, left, top, roofTint(b))
          break
        }
      }
    }
  }
  if (!view.roofs && g.pin && g.stage === 4) {
    const [a, b] = project(g.pin.x, g.pin.z)
    if (free(a, b + 47, 167, 58)) label(c, g.pin.label || g.pin.name || '목적지', a, b + 47, '#cbff55')
  }
  for (const [name, v] of stations) {
    const [a, b] = project(center(v), v)
    if (a < -17 || a > w + 17 || b < -80 || b > h + 86) continue
    const y = b - 69
    c.strokeStyle = '#48deb8'
    c.lineWidth = 3
    c.beginPath()
    c.moveTo(a, b - 13)
    c.lineTo(a, y)
    c.stroke()
    c.fillStyle = '#56edb1'
    c.beginPath()
    c.arc(a, b, 7, 0, 7)
    c.fill()
    const l = clamp(a, 80, w - 80)
    if (free(l, y, 143, 53)) label(c, name, l, y, '#d9fff1', '#0d463deb', compact ? 25 : 29)
  }
  const seen = new Set()
  if (view.zoom > 1.49) {
    c.textBaseline = 'middle'
    for (const s of roadLabels) {
      if (seen.has(s.name) || (s.w < 5.9 && view.zoom < 4)) continue
      const [a, b] = project((s.x + s.u) * 0.5, (s.z + s.v) * 0.5)
      let da = Math.atan2(-s.dx, s.dz)
      if (da > Math.PI * 0.5) da -= Math.PI
      if (da < -Math.PI * 0.5) da += Math.PI
      const size = s.w >= 13 ? 25 : 21,
        len = (s.name.length + 0.5) * size
      const snap = Math.abs(da) > 1.21
      if (!free(a, b, snap ? 44 : len, snap ? len : 45)) continue
      seen.add(s.name)
      c.save()
      c.translate(a, b)
      c.rotate(da)
      c.font = '700 ' + size + 'px' + fonts
      c.textAlign = 'center'
      c.strokeStyle = '#18263af3'
      c.lineWidth = 7
      c.strokeText(s.name, 0, 0)
      c.fillStyle = s.w > 11 ? '#f3f5fa' : '#b4cee5'
      c.fillText(s.name, 0, 0)
      c.restore()
    }
  } else {
    for (const [i, v] of crossings.entries()) {
      const [a, b] = project(center(v), v)
      const l = clamp(a, 73, w - 73)
      if (free(l, b + 66, 131, 49)) label(c, names[i], l, b + 66, '#b3c2da', '#18243ada', 21)
    }
  }
  if (!view.roofs && view.zoom > 2.99)
    for (const site of streetSites) {
      const { type, label: name } = site
      if (!['exit', 'bus', 'bike'].includes(type)) continue
      const [a, b] = project(site.x, site.z)
      const text =
        type === 'exit' ? name.split('  ').at(-1).replace('번 출구', '') : type === 'bus' ? 'B' : '자전거'
      const tint = type === 'exit' ? '#57ffc1' : type === 'bus' ? '#91d1ff' : '#dcdafc'
      if (free(a, b, text.length * 23 + 22, 42)) label(c, text, a, b, tint, '#121e36e6', 20)
    }
  // North is tilted from the local boulevard coordinate basis.
  c.translate(w - 59, 69)
  c.rotate(0.334)
  c.beginPath()
  c.moveTo(0, -24)
  c.lineTo(-13, 12)
  c.lineTo(0, 6)
  c.lineTo(13, 12)
  c.fillStyle = '#edf7ff'
  c.fill()
  c.font = '900 23px' + fonts
  c.textAlign = 'center'
  c.fillText('N', 0, -40)
  c.restore()
  const scale = [1000, 500, 250, 200, 100, 50, 25, 10, 5, 2, 1].find((v) => v * k < 163) || 1
  c.save()
  c.font = '750 20px' + fonts
  c.textAlign = 'left'
  c.fillStyle = '#111d31cc'
  c.fillRect(20, h - 81, Math.max(132, scale * k + 31), 66)
  c.lineWidth = 3
  c.strokeStyle = c.fillStyle = '#e7edf5'
  c.beginPath()
  c.moveTo(33, h - 40)
  c.lineTo(33, h - 29)
  c.lineTo(33 + scale * k, h - 29)
  c.lineTo(33 + scale * k, h - 40)
  c.stroke()
  c.fillText(scale + ' m', 33, h - 50)
  c.restore()
}
export function drawMap(canvas, game, full = false, detail = null) {
  const c = canvas.getContext('2d'),
    { width: w, height: h } = canvas
  const k = full ? Math.min(w / 3328, h / 900) * view.zoom : (detail?.zoom ?? 1.45),
    a = full ? Math.PI / 2 : game.a
  let x = game.x,
    z = game.z
  if (full) {
    view.k = k
    const spanX = Math.max(0, 495 - h / (2 * k)),
      spanZ = Math.max(0, 1675 - w / (2 * k))
    x = view.x = clamp(view.x, 53 - spanX, 53 + spanX)
    z = view.z = clamp(view.z, 1305 - spanZ, 1305 + spanZ)
  }
  c.setTransform(1, 0, 0, 1, 0, 0)
  c.fillStyle = '#131c2c'
  c.fillRect(0, 0, w, h)
  c.save()
  transform(c, w * 0.5, h * (full ? 0.5 : 0.6), a, k)
  c.translate(-x, -z)
  c.save()
  c.transform(0, 1, -1, 0, 520, -360)
  c.drawImage(buffer, 0, 0, 3450, 1050)
  c.restore()
  detail?.draw(c, game)
  if (full && view.roofs) drawRoofs(c, buildings, x, z, k, view.selected)
  const o = full && view.roofs ? null : game.objective
  if (o) {
    let vertices = [[game.x, game.z]]
    if ((game.stage < 4 || game.stage === 5 || game.stage === 7) && Math.abs(o.z - game.z) > 35) {
      let d = Math.sign(o.z - game.z)
      for (let u = game.z + d * 12; d * (o.z - u) > 14; u += d * 12)
        vertices.push([center(u) + (o.x - center(o.z)), u])
    }
    if (game.stage === 6 && onWheels(game.rescue)) {
      const r = game.rescue,
        course = alleys[r.leg]
      for (let v = r.u + 2; v < course.length; v += 2.5) {
        let p = course.sample(v)
        vertices.push([p.x, p.z])
      }
      vertices.push([course.end.x, course.end.z])
    }
    if (game.guide?.car) {
      for (let leg = game.guide; leg; leg = leg.next) vertices.push(leg.p)
    } else if (game.stage === 4 && game.pin) {
      const directions = updateTrip(game)
      vertices = directions.vertices
      if (directions.missed) c.setLineDash([8 / k, 8 / k])
    }
    if (!game.guide?.car && (game.stage !== 6 || !onWheels(game.rescue)) && !(game.stage === 4 && game.pin))
      vertices.push([o.x, o.z])
    path(c, vertices)
    c.strokeStyle = '#122e39'
    c.lineWidth = 14 / k
    c.stroke()
    c.strokeStyle = game.stage === 6 ? '#ffda55' : trace.includes(o) ? '#6af3ff' : '#caff50'
    c.lineWidth = 7 / k
    c.stroke()
    c.setLineDash([])
    diamond(c, o.x, o.z, 12 / k)
  }
  if (full && !view.roofs) {
    const ahead =
      game.stage === 0
        ? trace.slice(game.mission.next + 1)
        : game.stage === 3
          ? (game.bus ? lamps : screens).slice(game.mission.mark + 1)
          : []
    for (const dot of ahead) diamond(c, dot.x, dot.z, 7 / k)
  }
  if (game.stage === 7 && game.echo.index < 3) {
    const e = game.echo.truck
    c.fillStyle = '#dfa8ff'
    c.fillRect(e.x - 6 / k, e.z - 9 / k, 12 / k, 18 / k)
  }
  if (game.bus) {
    c.fillStyle = '#66f6ff'
    c.fillRect(game.bus.x - 7 / k, game.bus.z - 10 / k, 14 / k, 20 / k)
  }
  if (game.chaser) {
    c.fillStyle = '#ff3966'
    c.beginPath()
    c.arc(game.chaser.x, game.chaser.z, 12 / k, 0, 7)
    c.fill()
  }
  if (game.walk) diamond(c, game.car.x, game.car.z, 8 / k)
  c.translate(game.x, game.z)
  c.rotate(game.a)
  c.scale(1 / k, 1 / k)
  c.shadowColor = '#12142e'
  c.shadowBlur = 9
  path(c, [
    [0, -23],
    [-16, 16],
    [0, 10],
    [16, 16],
    [0, -23],
  ])
  c.lineJoin = 'round'
  c.lineWidth = 5
  c.strokeStyle = '#152a42'
  c.stroke()
  c.fillStyle = '#fff'
  c.fill()
  c.restore()
  if (full) {
    mapLabels(c, w, h, x, z, k, game)
    if (view.roofs && document.activeElement === canvas) {
      c.save()
      c.translate(w / 2, h / 2)
      for (const [color, width] of [
        ['#101c30', 6],
        ['#fff', 3],
      ]) {
        c.lineWidth = width
        c.strokeStyle = color
        c.beginPath()
        c.moveTo(-13, 0)
        c.lineTo(13, 0)
        c.moveTo(0, -13)
        c.lineTo(0, 13)
        c.stroke()
      }
      c.restore()
    }
  }
}

export function installAtlas(game, close, notify) {
  const $ = (id) => document.getElementById(id)
  const canvas = $('map')
  const active = () => !$('atlas').hidden && $('panel').open
  const pointers = new Map()
  let last = null,
    previous,
    drag = false,
    tap
  const maxZoom = () => (view.roofs ? 46 : 14)
  let normalHint, normalView
  const suggest = '건물을 눌러 높이와 출처를 확인하세요. 역 이름을 누르면 주변의 건물을 보여 줍니다.'
  const render = () => {
    if (!active()) return
    const rect = canvas.getBoundingClientRect()
    if (rect.width < 2 || rect.height < 2) return
    canvas.width = Math.round(rect.width * 2)
    canvas.height = Math.round(rect.height * 2)
    drawMap(canvas, game, true)
    $('zoomIn').disabled = view.zoom >= maxZoom() - 0.02
    $('zoomOut').disabled = view.zoom <= 1.003
    $('mapClear').hidden = view.roofs || game.stage !== 4 || !game.pin
  }
  const focus = (z, x, zoom) => {
    Object.assign(view, { x, z, zoom })
    render()
  }
  function report(b) {
    view.selected = b
    $('maphint').textContent = b ? roofSummary(b) : suggest
  }
  function inspect(b, zoomIn) {
    report(b)
    if (!b) return render()
    const scale = Math.min(canvas.width / 3328, canvas.height / 900)
    const fit =
      Math.min(canvas.width / Math.max(188, b.d * 2.9), canvas.height / Math.max(125, b.w * 3)) / scale
    focus(b.z, b.x, Math.min(maxZoom(), zoomIn ? fit : Math.max(view.zoom, Math.min(fit, 7.2))))
  }
  const stopRoof = (index) =>
    inspect(
      buildings.find((b) => b.id === [562011059, 1078788207, 85032873][index]),
      true
    )
  function roofs(on) {
    selection++
    view.roofs = on
    view.selected = null
    $('mapRoofs').setAttribute('aria-pressed', String(on))
    $('roofLegend').hidden = !on
    if (on) {
      normalView = { x: view.x, z: view.z, zoom: view.zoom }
      normalHint = $('maphint').textContent
      $('maphint').textContent = suggest
    }
  }
  const reset = () => {
    if (view.roofs) report(null)
    focus(1305, 53, 1)
  }
  const here = () => {
    if (view.roofs) report(null)
    focus(game.z, game.x, view.roofs ? 10 : innerWidth < 580 ? 6.8 : 4.52)
  }
  const point = (e) => {
    const b = canvas.getBoundingClientRect()
    return [
      ((e.clientX - b.left - b.width * 0.5) * canvas.width) / b.width,
      ((e.clientY - b.top - b.height * 0.5) * canvas.height) / b.height,
    ]
  }
  function zoom(f, x = 0, y = 0) {
    const before = view.zoom
    view.zoom = clamp(before * f, 1, maxZoom())
    const ratio = 1 - before / view.zoom
    view.z += (x * ratio) / view.k
    view.x -= (y * ratio) / view.k
    render()
  }
  let selection = 0
  async function choose(a, b) {
    const rawZ = view.z + a / view.k,
      rawX = view.x - b / view.k
    if (view.roofs) {
      const hit = pickRoof(buildings, rawX, rawZ, Math.min(12, 14 / view.k))
      if (!hit && view.zoom < 4.5) {
        focus(rawZ, rawX, 7.2)
        report(null)
        return
      }
      return inspect(hit, false)
    }
    if (game.stage !== 4) return
    const request = ++selection
    if (rawX < -345 || rawX > 460 || rawZ < -293 || rawZ > 2907) {
      $('maphint').textContent = '건물과 도로가 표시된 구역 안을 선택하세요.'
      return
    }
    let z = clamp(rawZ, -275, 2885),
      x = clamp(rawX, -321, 436),
      label
    for (const [name, k] of stations) {
      const dx = (center(k) - x) * view.k,
        dz = (z - k) * view.k
      if (Math.abs(dz) < 76 && Math.abs(dx + 69) < 33) {
        z = k + (k === 2526 ? -65 : 44)
        x = center(z) + (k === 2526 ? -9.6 : 9.6)
        label = name
        break
      }
    }
    if (!gridReady()) {
      $('maphint').textContent = '선택한 위치까지 가는 길을 준비하는 중입니다.'
      try {
        await loadGrid()
      } catch {
        if (active() && request === selection)
          $('maphint').textContent = '경로를 받지 못했습니다. 연결을 확인하고 목적지를 다시 눌러 주세요.'
        return
      }
      if (request !== selection || !active() || game.stage !== 4) return
    }
    const dest = anchor(x, z)
    if (!dest) {
      $('maphint').textContent = '접근할 수 있는 도로를 찾지 못했습니다. 가까운 길을 선택하세요.'
      return
    }
    dest.label = label || dest.name
    game.pin = dest
    const directions = updateTrip(game)
    if (directions.missed && directions.total > 15) {
      game.pin = null
      game.directions = null
      $('maphint').textContent = '먼저 내 차를 도로에 세운 뒤 지도를 열어 주세요.'
      return
    }
    close()
    notify(
      dest.label +
        (dest.snap >= 7 ? '  ·  ' + Math.round(dest.snap) + 'm 옆 도로로 안내' : '  ·  안내 시작')
    )
  }
  for (const b of document.querySelectorAll('[data-stop]'))
    b.onclick = () => {
      if (view.roofs) return stopRoof(Number(b.dataset.stop))
      const [name, z] = stations[Number(b.dataset.stop)]
      focus(z, center(z), innerWidth < 580 ? 8.3 : 5.2)
      if (game.stage === 4)
        $('maphint').textContent = name + ' 부근을 보고 있습니다. 길이나 역 이름을 누르면 안내합니다.'
    }
  $('mapRoofs').onclick = () => {
    roofs(!view.roofs)
    if (view.roofs) {
      if (view.zoom < 2) return stopRoof(0)
      render()
    } else {
      $('maphint').textContent = normalHint
      focus(normalView.z, normalView.x, normalView.zoom)
    }
  }
  $('mapFit').onclick = reset
  $('mapMe').onclick = here
  $('zoomIn').onclick = () => zoom(1.63)
  $('zoomOut').onclick = () => zoom(1 / 1.63)
  $('mapClear').onclick = () => {
    game.pin = null
    game.directions = null
    close()
    notify('목적지 안내를 종료했습니다')
  }
  function points() {
    const [p, q] = [...pointers.values()]
    return q ? [(p[0] + q[0]) * 0.5, (p[1] + q[1]) * 0.5, Math.hypot(q[0] - p[0], q[1] - p[1])] : p
  }
  canvas.addEventListener(
    'wheel',
    (e) => {
      e.preventDefault()
      zoom(Math.exp(-e.deltaY * 0.0027), ...point(e))
    },
    { passive: false }
  )
  canvas.onpointerdown = (e) => {
    if (e.button !== 0) return
    canvas.setPointerCapture(e.pointerId)
    pointers.set(e.pointerId, point(e))
    drag = pointers.size > 1
    previous = tap = points()
  }
  canvas.onpointermove = (e) => {
    if (!pointers.has(e.pointerId)) return
    pointers.set(e.pointerId, point(e))
    const now = points()
    if (!drag && Math.hypot(now[0] - tap[0], now[1] - tap[1]) < 12) return
    drag = true
    view.z -= (now[0] - previous[0]) / view.k
    view.x += (now[1] - previous[1]) / view.k
    if (now[2] > 15 && previous[2] > 15) zoom(now[2] / previous[2], now[0], now[1])
    else render()
    previous = now
  }
  function release(e) {
    if (!pointers.delete(e.pointerId)) return
    if (pointers.size) {
      previous = points()
      return
    }
    if (!drag && e.type === 'pointerup') choose(...point(e))
    previous = null
  }
  canvas.onpointerup = canvas.onpointercancel = canvas.onlostpointercapture = release
  canvas.onfocus = canvas.onblur = () => {
    if (view.roofs) requestAnimationFrame(render)
  }
  addEventListener('resize', render)
  function key(e) {
    if (!active()) return
    const k = e.code
    if (k === 'Equal' || k === 'NumpadAdd') zoom(1.51)
    else if (k === 'Minus' || k === 'NumpadSubtract') zoom(1 / 1.51)
    else if (k === 'Home') here()
    else if (k === 'Digit0') reset()
    else if (k === 'Enter' && document.activeElement === canvas) choose(0, 0)
    else if (k.startsWith('Arrow')) {
      view.z += (((k === 'ArrowRight') - (k === 'ArrowLeft')) * 156) / view.k
      view.x += (((k === 'ArrowUp') - (k === 'ArrowDown')) * 88) / view.k
      render()
    } else return
    e.preventDefault()
    e.stopImmediatePropagation()
  }
  document.addEventListener('keydown', key, true)
  return (heightMode = false) => {
    roofs(false)
    if (game.stage === 4 && !gridReady()) loadGrid().catch(() => {})
    pointers.clear()
    drag = false
    previous = null
    if (innerWidth < 620) here()
    else reset()
    if (game.stage === 4 && game.pin)
      $('maphint').textContent = '안내 중  ·  ' + game.pin.label + '　다른 길을 누르면 목적지를 바꿉니다.'
    if (heightMode) {
      roofs(true)
      stopRoof(0)
    }
  }
}

// The small screen reuses the north-up atlas, including the original street
// edges. Redraw on a quantized position or heading change, never every frame.
export function cabinMap(c, w, h, id, state) {
  const x = state?.x ?? center(2526),
    z = state?.z ?? 2526,
    a = state?.a ?? 0
  const aim = state?.objective
  const accent = id === 2 ? '#9bd8f2' : id ? '#76ffe2' : '#ff9658'
  const scale = 0.592,
    top = 48,
    row = top + (h - top) / 2
  const cx = clamp(z - Math.cos(a) * 185, 180, 2534)
  const cy = clamp(x + Math.sin(a) * 41, -321, 325)
  const px = (n) => (n - cx) * scale + w * 0.5
  const py = (n) => (cy - n) * scale + row
  c.save()
  c.fillStyle = '#0a1320'
  c.fillRect(0, 0, w, h)
  c.drawImage(
    buffer,
    (360 + cx - w / (2 * scale)) * density,
    (520 - cy - (h - top) / (2 * scale)) * density,
    (w / scale) * density,
    ((h - top) / scale) * density,
    0,
    top,
    w,
    h - top
  )
  c.beginPath()
  for (let n = cx - 560; n <= cx + 560; n += 24) c.lineTo(px(n), py(center(n)))
  c.strokeStyle = accent
  c.lineWidth = 9
  c.stroke()
  for (const [name, v] of stations) {
    const sx = px(v),
      sy = py(center(v))
    if (sx < -55 || sx > w + 55) continue
    c.fillStyle = '#ecfbff'
    c.beginPath()
    c.arc(sx, sy, 10, 0, 2 * Math.PI)
    c.fill()
    c.textAlign = 'center'
    c.fillStyle = '#0f2132'
    c.fillRect(sx - 56, sy - 67, 112, 40)
    c.fillStyle = '#ffffff'
    c.font = '800 30px Arial, sans-serif'
    c.fillText(name, sx, sy - 36)
  }
  if (Number.isFinite(aim?.x) && Number.isFinite(aim?.z))
    diamond(c, clamp(px(aim.z), 20, w - 20), clamp(py(aim.x), top + 22, h - 20), 14)
  c.save()
  c.translate(clamp(px(z), 16, w - 16), clamp(py(x), top + 16, h - 16))
  c.rotate(-a)
  c.beginPath()
  c.moveTo(-24, 0)
  c.lineTo(13, -16)
  c.lineTo(8, 0)
  c.lineTo(13, 16)
  c.closePath()
  c.fillStyle = '#fbfeff'
  c.strokeStyle = '#0d3351'
  c.lineWidth = 10
  c.stroke()
  c.fill()
  c.restore()
  c.fillStyle = '#08121e'
  c.fillRect(0, 0, w, top)
  c.fillStyle = '#b3e3fe'
  c.textAlign = 'left'
  c.font = 'bold 26px Arial'
  c.fillText('심야선    /    219', 23, 33)
  c.textAlign = 'right'
  c.fillStyle = accent
  const next = Number.isFinite(aim?.x) && Number.isFinite(aim?.z) ? Math.hypot(aim.z - z, aim.x - x) : NaN
  c.fillText(Number.isFinite(next) ? '목표   ' + Math.round(next) + ' m' : 'TEHERAN  RO', 610, 32)
  c.restore()
}
