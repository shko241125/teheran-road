import { looks } from './isol-looks.js'
import { steerColumn } from './fitted-vehicle.js'
import { targetUI } from './look-at.js'
import { inspection } from './inspection.js'

import { dodgeFrame, evadeTicks } from './sidestep.js'
import { radioCue, transmissions } from './walkie.js'
import * as T from 'three'
import { flightFrame, totalJump } from './leap.js'
import { vehicleFit as axles, spinWheels } from './vehicle-fit.js'
import { mesh, box, material, unlit, bake } from './models.js'
import { canvasTexture } from './city.js'
import { fleet, selectPaint, installVehicle } from './vehicles.js'
import { clamp } from './sim.js'
const $ = (id) => document.getElementById(id)
const hex = (n) => '#' + n.toString(16).padStart(6, '0')
// A single ground plane includes the broad penumbra and four tyre
// contacts. The texture is prepared only for the model the user inspects.
function groundOcclusion(id) {
  const spec = axles[id],
    cfg = fleet[id]
  return canvasTexture(384, 512, (c, w, h) => {
    c.translate(w / 2, h / 2)
    c.scale(w / (cfg.width * 1.7), h / (cfg.length * 1.37))
    function pool(x, z, rx, rz, alpha, core) {
      c.save()
      c.translate(x, z)
      c.scale(rx, rz)
      const grad = c.createRadialGradient(0, 0, core, 0, 0, 1)
      grad.addColorStop(0, 'rgba(1,3,11,' + alpha + ')')
      grad.addColorStop(0.54, 'rgba(1,3,12,' + alpha * 0.48 + ')')
      grad.addColorStop(1, 'rgba(1,4,12,0)')
      c.fillStyle = grad
      c.fillRect(-1, -1, 2, 2)
      c.restore()
    }
    pool(0, 0, cfg.width * 0.82, cfg.length * 0.675, 0.87, 0.26)
    for (const s of [-1, 1]) {
      pool(s * cfg.width * 0.198, 0, cfg.width * 0.423, cfg.length * 0.593, 0.84, 0.39)
      for (const [z, track] of [
        [spec.front, spec.frontTrack],
        [spec.back, spec.rearTrack],
      ]) {
        const x = s * track
        pool(x, z, 0.386, 0.484, 0.76, 0.13)
        pool(x, z, 0.222, 0.263, 1, 0.29)
        pool(x, z, 0.154, 0.138, 0.91, 0.32)
      }
    }
  })
}
function depot() {
  const scene = new T.Scene(),
    camera = new T.PerspectiveCamera(35, 1, 0.05, 48)
  const cool = unlit(0x97eef9),
    white = unlit(0xe0ecff),
    hazard = unlit(0xf9ae50)
  const shell = new T.Group()
  scene.userData.depot = true
  scene.add(shell)
  scene.background = new T.Color(0x101724)
  scene.fog = new T.Fog(0x141d35, 9, 27)
  scene.add(new T.HemisphereLight(0xe3eeff, 0x9d84a0, 1.46))
  const lamps = []
  for (const [color, strength, x, y, z] of [
    [0xffedd6, 2.43, 6, 12, 3],
    [0x79dfff, 2.03, -8, 6, -4],
    [0xffb6ae, 1.24, 2, 3, -7],
  ]) {
    const lamp = new T.DirectionalLight(color, strength)
    lamp.position.set(x, y, z)
    scene.add(lamp)
    lamps.push(lamp)
  }
  const deck = canvasTexture(1024, 1024, (c, w, h) => {
    c.fillStyle = '#444e61'
    c.fillRect(0, 0, w, h)
    c.strokeStyle = '#222c41'
    c.lineWidth = 2
    for (let i = 0; i <= w; i += 128) {
      c.strokeRect(i, 0, 128, h)
      c.strokeRect(0, i, w, 128)
    }
    c.translate(512, 512)
    for (const [r, col, size] of [
      [410, '#192339', 4],
      [400, '#7888a1', 1.5],
      [374, '#d6f6f8', 2],
      [348, '#243244', 1],
    ]) {
      c.strokeStyle = col
      c.lineWidth = size
      c.beginPath()
      c.arc(0, 0, r, 0, Math.PI * 2)
      c.stroke()
    }
    for (let i = 0; i < 96; i++) {
      c.fillStyle = i % 4 ? '#acbdd3' : '#d1ff66'
      c.fillRect(-1, 380, 2, i % 4 ? 6 : 14)
      c.rotate(Math.PI / 48)
    }
    for (const sign of [-1, 1]) {
      c.fillStyle = '#dbe6f6'
      c.fillRect(-264, sign * 180, 528, 3)
      c.fillRect(-264, sign * 187, 528, 1)
      c.fillStyle = '#182238'
      c.fillRect(-259, sign * 225, 89, 13)
      c.fillStyle = '#b6efdd'
      c.font = 'bold 10px Arial'
      c.fillText('T H R    /    2 1 9', -252, sign * 225 + 10)
    }
    let shade = c.createRadialGradient(0, 0, 80, 0, 0, 545)
    shade.addColorStop(0, '#a4bfd137')
    shade.addColorStop(1, '#040c20b0')
    c.fillStyle = shade
    c.fillRect(-512, -512, 1024, 1024)
  })
  box(shell, 0, -0.15, 0, 60, 0.2, 60, 0x171c2b)
  mesh(
    shell,
    new T.PlaneGeometry(10, 10),
    new T.MeshPhongMaterial({ map: deck, shininess: 5 }),
    0,
    0.001
  ).rotation.x = -Math.PI / 2
  const occlusion = canvasTexture(256, 256, (c) => {
    const grad = c.createRadialGradient(128, 128, 34, 128, 128, 128)
    grad.addColorStop(0, '#00000aff')
    grad.addColorStop(0.53, '#00000ae6')
    grad.addColorStop(1, '#00000a00')
    c.fillStyle = grad
    c.fillRect(0, 0, 256, 256)
  })
  const shadow = mesh(
    scene,
    new T.PlaneGeometry(1, 1),
    new T.MeshBasicMaterial({ map: occlusion, transparent: true, depthWrite: false }),
    0,
    0.012,
    0
  )
  shadow.rotation.x = -Math.PI / 2
  const lettering = canvasTexture(2048, 512, (c, w, h) => {
    c.fillStyle = '#283549'
    c.fillRect(0, 0, w, h)
    c.fillStyle = '#b6e8f1'
    c.font = 'italic 950 215px Arial'
    c.fillText('NIGHTLINE', 82, 293, 1480)
    c.fillStyle = '#a9b8d0'
    c.font = 'bold 58px Arial'
    c.fillText('T E H E R A N     /     S E O U L      •      M O B I L I T Y', 108, 398, 1270)
    c.fillStyle = '#caff55'
    c.font = 'italic 900 292px Arial'
    c.fillText('02', 1590, 354, 377)
    c.fillStyle = '#0e18252e'
    for (let v = 0; v < 512; v += 24) c.fillRect(0, v, w, 4)
  })
  const letteringMat = new T.MeshBasicMaterial({ map: lettering })
  for (let side = 0; side < 4; side++) {
    const wall = new T.Group()
    wall.rotation.y = (side * Math.PI) / 2
    shell.add(wall)
    box(wall, 0, 4, -8.4, 16.8, 9, 0.25, 0x202e42)
    mesh(wall, new T.PlaneGeometry(10.6, 2.65), letteringMat, 0, 2.86, -8.21)
    for (let i = -8; i <= 8; i++) {
      if (Math.abs(i) >= 6) {
        box(wall, i, 3, -8, 0.27, 6, 0.42, 0x132134)
        box(wall, i, 2, -7.77, 0.046, 3.63, 0.027, i % 2 ? cool : white)
      }
      box(wall, i, 0.4, -8, 0.981, 0.8, 0.48, 0x101725)
      box(wall, i, 0.397, -7.74, 0.55, 0.041, 0.023, hazard)
    }
    for (let z = -7; z < 0; z += 2.1) {
      box(wall, 0, 5.5, z, 14, 0.142, 0.366, 0x171f32)
      box(wall, 0, 5.414, z, 12, 0.037, 0.189, white)
    }
    box(wall, 0, 1.146, -8.11, 16, 0.045, 0.11, cool)
    box(wall, 0, 4.441, -8.025, 16, 0.102, 0.14, white)
    bake(wall)
  }
  bake(shell)
  const turntable = new T.Group()
  scene.add(turntable)
  // A seamless portrait sweep keeps the depot lettering out of the close lens.
  const softbox = canvasTexture(1024, 1024, (c, w, h) => {
    const g = c.createRadialGradient(w * 0.62, h * 0.46, 15, w * 0.55, h * 0.5, w * 0.56)
    g.addColorStop(0, '#516375')
    g.addColorStop(0.45, '#2a3c50')
    g.addColorStop(1, '#0c1224')
    c.fillStyle = g
    c.fillRect(0, 0, w, h)
    const wash = c.createLinearGradient(0, 0, w, h)
    wash.addColorStop(0, 'rgba(89,170,183,.32)')
    wash.addColorStop(0.54, 'rgba(120,190,219,0)')
    wash.addColorStop(1, 'rgba(242,156,114,.19)')
    c.fillStyle = wash
    c.fillRect(0, 0, w, h)
  })
  const sweep = mesh(
    scene,
    new T.PlaneGeometry(2, 2),
    new T.MeshBasicMaterial({ map: softbox, depthTest: true, depthWrite: true })
  )
  sweep.renderOrder = -100
  const contact = []
  function setGround(id) {
    shadow.material.map = id == null ? occlusion : (contact[id] ??= groundOcclusion(id))
  }
  return { scene, camera, turntable, shadow, shell, lamps, sweep, setGround }
}
export function createGarage(renderer, game, getVehicle, crewKit, onFinish) {
  let room = null,
    selected = 0,
    colors,
    spin = 0,
    height = 0,
    drag = null,
    start = 0
  const playback = inspection()
  const area = $('turntable')
  const sight = targetUI(area)
  let driving,
    column,
    generation = 0,
    handTime = 0
  const actors = []
  let coupled = false
  let carView = 0
  const carCams = [...$('carView').children]
  const wheelPoint = new T.Vector3(),
    subjectPoint = new T.Vector3(),
    upAxis = new T.Vector3(0, 1, 0)
  function carFraming(i) {
    carView = i
    if (i === 6) handTime = 0
    spin = [2.42, Math.PI - 0.288, 1.934, -0.054, 0.329, -2.12, 0][i]
    height = [0.245, 0.157, 0.134, 0.286, 0.213, 0.013, 0.175][i]
    for (const [k, b] of carCams.entries()) b.setAttribute('aria-pressed', k === i ? 'true' : 'false')
    $('dragText').textContent =
      i === 6
        ? '좌우로 드래그  ·  A D 조향  ·  S 정렬'
        : i === 3
          ? '드래그해서 실내 둘러보기'
          : '드래그해서 차량 둘러보기'
    start = performance.now()
  }
  for (const [i, b] of carCams.entries()) b.onclick = () => carFraming(i)
  let crew = false,
    inspect,
    helmet = true,
    climb = false,
    classic = false,
    pace = 0,
    expression = 0,
    previewT = 0,
    frameIndex = 1
  let outfit, lab, section
  const log = $('broadcast'),
    caption = $('airSay'),
    lamp = $('airNo')
  let read = -1,
    lineKey = -1,
    word = -1
  function updateCaption(cue) {
    if (log.hidden !== !cue) log.hidden = !cue
    if (!cue) return
    if (lineKey !== cue.idx) {
      lineKey = cue.idx
      word = -1
      log.setAttribute('aria-label', cue.text + '　다음 대사')
      caption.replaceChildren(
        ...Array.from(cue.text, (ch) => {
          const part = document.createElement('span')
          part.textContent = ch
          return part
        })
      )
    }
    const badge = cue.listening ? '수신 대기' : '송신 0' + (cue.idx + 1)
    if (lamp.textContent !== badge) {
      lamp.textContent = badge
      log.classList.toggle('listening', cue.listening)
    }
    if (cue.index !== word) {
      caption.children[word]?.classList.remove('saying')
      word = cue.index
      caption.children[word]?.classList.add('saying')
    }
    const tick = Math.round(cue.progress * 400)
    if (read !== tick) {
      read = tick
      log.style.setProperty('--read', tick * 0.25 + '%')
    }
  }
  log.onclick = () => {
    if (!crew || expression !== 3) return
    previewT = transmissions[(radioCue(previewT).idx + 1) % transmissions.length].start + 0.06
  }
  const loaded = new Map()
  $('retryIsol').onclick = () => inspect.retry()
  function profession() {
    const ready = inspect.uniform === 'ready'
    const failed = inspect.uniform === 'fallback'
    $('retryIsol').hidden = !failed
    const apply = $('gearApply')
    apply.disabled = !ready
    const label = failed
      ? '불러오기 실패'
      : !ready
        ? outfit?.look
          ? '의상을 불러오는 중…'
          : '한이솔을 불러오는 중…'
        : lab
          ? '의상 적용 후 돌아가기'
          : '장비 적용'
    if (apply.textContent !== label) apply.textContent = label
    const title = climb
      ? '심야선 복구반　·　고층 구조 장비'
      : classic
        ? '심야선 통신 복구반　·　작업복'
        : inspect.uniform === 'loading'
          ? '219 기동복을 불러오는 중'
          : inspect.uniform === 'fallback'
            ? '연결을 확인하고 다시 시도하세요'
            : outfit?.look
              ? looks[outfit.look]
              : outfit
                ? (outfit.top === 'tee' ? '반팔 티' : '스포츠 브라') +
                  '　/　' +
                  { base: '기본 쇼츠', leggings: '레깅스', denim: '청바지', skirt: '치마' }[outfit.bottom]
                : '통신 복구반　·　재킷과 레깅스'
    if ($('profession').textContent !== title) $('profession').textContent = title
  }
  function fit(active, original = false) {
    climb = active
    classic = original
    const suit = climb ? 'ascent' : classic ? 'work' : 'unit'
    if (!loaded.has(suit)) loaded.set(suit, crewKit().runner(climb, classic))
    inspect = loaded.get(suit)
    inspect.outfit(outfit)
    room.turntable.clear()
    room.turntable.add(inspect.root)
    profession()
  }
  const racks = ['frameRack', 'paceRack', 'gearRack', 'moodRack']
  function mark() {
    if (lab) {
      $('ridePose').setAttribute('aria-pressed', !!lab.clip)
      $('scanLook').setAttribute('aria-pressed', lab.scanning)
      for (const name of ['look', 'top', 'bottom', 'section']) {
        for (const b of $('gearPage').querySelectorAll('[data-' + name + ']'))
          b.setAttribute(
            'aria-pressed',
            b.dataset[name] === (name === 'section' ? section : outfit?.[name])
          )
      }
      $('baseSet').setAttribute('aria-pressed', outfit?.top === 'sport' && outfit.bottom === 'base')
      $('uniformSet').setAttribute('aria-pressed', !outfit)
    }
    sight.show(crew && expression === 4)
    log.hidden = !crew || expression !== 3
    $('dragText').hidden = !log.hidden
    area.classList.toggle('airing', !log.hidden)
    for (const [i, rack] of racks.entries())
      for (const [j, button] of [...$(rack).children].entries()) {
        button.setAttribute(
          'aria-pressed',
          j ===
            [
              frameIndex,
              lab?.scanning || lab?.clip ? -1 : pace,
              outfit ? -1 : climb ? 2 : classic ? 3 : helmet ? 0 : 1,
              expression,
            ][i]
            ? 'true'
            : 'false'
        )
      }
  }
  for (const [i, rack] of racks.entries())
    for (const [j, button] of [...$(rack).children].entries()) {
      button.onclick = () => {
        if (i === 0) frameIndex = j
        if (i === 1 && lab) {
          lab.scanning = false
          lab.clip = null
        }
        if (i === 1) {
          pace = j
          previewT = 0
          if (j) frameIndex = 0
        }
        if (i === 2) {
          outfit = null
          inspect.outfit(null)
          helmet = j === 0
          if (climb !== (j === 2) || classic !== (j === 3)) {
            fit(j === 2, j === 3)
            frameIndex = 0
            pace = 0
            previewT = 0
          }
        }
        if (i === 3) {
          expression = j
          previewT = 0
          frameIndex = Math.max(2, frameIndex)
          pace = 0
        }
        if (expression === 4) {
          if (i === 1 && j > 0) expression = 0
          else {
            spin = Math.PI
            height = 0
            if (i === 3 || i === 2) frameIndex = 3
          }
        }
        start = performance.now() + 3400
        mark()
      }
    }
  function resetLab() {
    lab = { scanning: false }
    for (const input of $('adjust').querySelectorAll('input')) {
      input.value = input.defaultValue
      input.oninput()
    }
    spin = Math.PI
    height = 0
    expression = pace = previewT = 0
    mark()
  }
  function switchTab(tab) {
    section = tab
    lab.clip = null
    $('gearPage').scrollTop = 0
    $('gearPage').dataset.panel = section
    if (section === 'face') {
      pace = 0
      lab.scanning = false
      frameIndex = 3
    } else {
      frameIndex = 0
      if (expression >= 3) expression = 0
    }
    mark()
  }
  function toggleLab(active) {
    const title = active ? '캐릭터 관찰실' : '테헤란 차고'
    $('roomName').textContent = title
    $('inspectMode').hidden = active
    $('showroom').ariaLabel = title
    $('gearPage').classList.toggle('lab', active)
    $('gearPage').scrollTop = 0
    $('gearApply').textContent = active ? '의상 적용 후 돌아가기' : '장비 적용'
    if (!active) {
      lab = null
      return
    }
    helmet = false
    fit(false)
    resetLab()
    switchTab('face')
  }
  $('visitLab').onclick = () => toggleLab(true)
  for (const b of $('labTabs').children) b.onclick = () => switchTab(b.dataset.section)
  for (const [i, b] of [...$('orbitRack').children].entries())
    b.onclick = () => {
      spin = [Math.PI, Math.PI * 1.5, 0, 5.56][i]
      height = i === 3 ? -0.32 : 0
      if (i === 3) frameIndex = 3
      if (expression === 4) expression = 0
      mark()
    }
  for (const input of $('adjust').querySelectorAll('input'))
    input.oninput = () => {
      const key = input.id.slice(3).toLowerCase(),
        degrees = key === 'turn' || key === 'nod'
      lab[key] = Number(input.value) * (degrees ? Math.PI / 180 : 0.01)
      input.nextElementSibling.value = input.value + (degrees ? '°' : '%')
      if ((key === 'jaw' || key === 'gaze') && expression >= 3) {
        expression = 0
        mark()
      }
    }
  $('labReset').onclick = resetLab
  $('scanLook').onclick = () => {
    lab.clip = null
    lab.scanning = !lab.scanning
    previewT = pace = expression = 0
    if (lab.scanning) frameIndex = 2
    mark()
  }
  $('ridePose').onclick = () => {
    lab.scanning = false
    lab.clip = lab.clip ? null : 'ride'
    previewT = pace = expression = frameIndex = 0
    height = 0
    spin = lab.clip ? Math.PI * 1.39 : Math.PI
    mark()
  }
  function wear(value) {
    outfit = value
    inspect.outfit(value)
    frameIndex = 0
    height = 0
    mark()
  }
  const baseLayer = { top: 'sport', bottom: 'base' }
  for (const b of $('wardrobe').querySelectorAll('[data-top],[data-bottom]'))
    b.onclick = () => wear({ ...(outfit?.top ? outfit : baseLayer), ...b.dataset })
  for (const b of $('lookRack').querySelectorAll('[data-look]'))
    b.onclick = () => wear({ look: b.dataset.look })
  $('baseSet').onclick = () => wear(baseLayer)
  $('uniformSet').onclick = () => wear(null)
  function inspectCrew(active) {
    toggleLab(false)
    crew = active
    if (!crew) sight.show(false)
    log.hidden = !crew || expression !== 3
    $('dragText').hidden = !log.hidden
    area.classList.toggle('airing', !log.hidden)
    $('gearPage').hidden = !crew
    $('carPage').hidden = crew
    $('inspectMode').textContent = crew ? '차량 보기　↗' : '한이솔 보기　↗'
    $('inspectMode').ariaLabel = crew ? '차량 보기' : '한이솔 인물 보기'
    $('dragText').textContent = crew ? '드래그해서 둘러보기' : '드래그해서 차량 둘러보기'
    start = performance.now()
    if (crew) {
      fit(climb, classic)
      spin = Math.PI + (expression === 4 ? 0 : 0.281)
      height = expression === 4 ? 0 : 0.016
      room.turntable.clear()
      room.turntable.add(inspect.root)
      room.setGround(null)
      room.shadow.scale.set(0.88, 1.11, 1)
      mark()
    } else {
      carFraming(0)
      showVehicle()
    }
  }
  $('inspectMode').onclick = () => inspectCrew(!crew)
  $('gearApply').onclick = () => finish(true)
  function showVehicle() {
    const id = selected,
      cfg = fleet[id],
      v = getVehicle(id)
    if (!carView) spin = [2.42, 0.82, 2.42, 0.82, 2.42, 0.82, 2.42, 0.82, 2.42, 0.82][id]
    const token = ++generation
    column = driving = null
    room.turntable.clear()
    const select = $('carChoose')
    select.disabled = true
    const present = () => {
      if (token !== generation || crew || $('showroom').hidden) return
      const preview = v.root.clone(true)
      for (const driver of preview.getObjectsByProperty('name', 'driver close')) driver.removeFromParent()
      preview.traverse((m) => {
        if (['grip', 'driver arms', 'driver street'].includes(m.name)) m.visible = false
        if (['knuckle', 'rolling', 'steering', 'coach'].includes(m.name)) m.rotation.set(0, 0, 0)
      })
      preview.position.set(0, 0.012, 0)
      preview.rotation.set(0, 0, 0)
      preview.visible = true
      room.turntable.add(preview)
      column = preview.getObjectByName('steering')
      select.disabled = false
      select.textContent = coupled ? '장비와 차량 함께 적용' : '이 차량 선택'
    }
    const failed = () => {
      if (token !== generation || crew || $('showroom').hidden) return
      select.textContent = '차량 다시 불러오기'
      select.disabled = false
    }
    room.setGround(id)
    room.shadow.scale.set(cfg.width * 1.7, cfg.length * 1.37, 1)
    $('carName').textContent = cfg.name
    coupled = classic !== !!game.classic || climb !== !!game.climb || helmet !== (game.helmet !== false)
    select.textContent = '차량을 불러오는 중'
    if (v.loaded) present()
    else v.ready.then(present, failed)
    $('carCode').textContent = cfg.code
    $('carInfo').textContent = cfg.summary
    $('carIndex').textContent = String(id + 1).padStart(2, '0') + '   /   ' + fleet.length
    $('vehicleSpecs').innerHTML = [
      ['길이', cfg.length.toFixed(2) + ' m'],
      ['주행 상한', Math.round(cfg.top * 3.6) + ' km/h'],
      ['부스트 상한', Math.round(cfg.boost * 3.6) + ' km/h'],
    ]
      .map(([k, value]) => '<div><span>' + k + '</span><b>' + value + '</b></div>')
      .join('')
    const colorsEl = $('swatches')
    colorsEl.replaceChildren()
    for (const [i, [label, color]] of cfg.colors.entries()) {
      const swatch = document.createElement('button')
      swatch.style.setProperty('--paint', hex(color))
      swatch.title = label
      swatch.setAttribute('aria-label', label)
      swatch.onclick = () => {
        colors[selected] = i
        paint()
      }
      colorsEl.appendChild(swatch)
    }
    paint()
  }
  function paint() {
    const id = selected,
      c = colors[id]
    getVehicle(id).paint.color.setHex(selectPaint(id, c))
    $('colorName').textContent = fleet[id].colors[c][0]
    for (const [i, b] of [...$('swatches').children].entries())
      b.setAttribute('aria-pressed', i === c ? 'true' : 'false')
  }
  function enter(seeCrew = false, showId, pair = false) {
    playback.reset()
    previewT = 0
    if (!room) room = depot()
    selected = showId ?? game.vehicleId
    colors = [...game.paint]
    spin = 0.82
    height = 0.245
    start = performance.now()
    $('showroom').hidden = false
    document.body.classList.add('inGarage')
    $('hud').inert = true
    outfit = pair ? null : game.outfit
    helmet = !pair && game.helmet !== false
    climb = pair || !!game.climb
    classic = !climb && !!game.classic
    coupled = false
    pace = 0
    expression = 0
    frameIndex = 1
    inspectCrew(seeCrew)
    if (pair) carFraming(5)
  }
  function finish(commit) {
    if (commit && crew && inspect.uniform !== 'ready') return
    if (commit && !crew && !column) {
      if (!$('carChoose').disabled) {
        getVehicle(selected).load()
        showVehicle()
      }
      return
    }
    if ($('showroom').hidden) return
    if (commit) {
      if (crew || coupled) {
        game.helmet = helmet
        game.climb = climb
        game.classic = classic
        game.outfit = climb || classic ? null : outfit
      }
      if (!crew) {
        installVehicle(game, selected)
        game.paint = colors
      }
      game.save(game, crew ? 'crew' : 'vehicle')
    }
    for (let i = 0; i < fleet.length; i++)
      getVehicle(i, false)?.paint.color.setHex(selectPaint(i, game.paint[i]))
    $('showroom').hidden = true
    document.body.classList.remove('inGarage')
    $('hud').inert = false
    room.turntable.clear()
    renderer.setViewport(0, 0, innerWidth, innerHeight)
    drag = null
    const gear =
      coupled && !crew
        ? climb
          ? '등강복'
          : classic
            ? '기존 작업복'
            : helmet
              ? '현장 헬멧'
              : '무전 이어셋'
        : ''
    for (const actor of actors) actor?.torso.removeFromParent()
    driving = null
    onFinish(commit, crew, gear)
  }
  function step(d) {
    if (crew) {
      frameIndex = (frameIndex + d + 5) % 5
      mark()
      return
    }
    selected = (selected + d + fleet.length) % fleet.length
    showVehicle()
  }
  $('carPrev').onclick = () => step(-1)
  $('carNext').onclick = () => step(1)
  $('carChoose').onclick = () => finish(true)
  $('carBack').onclick = () => finish(false)
  function turnBy(delta) {
    if ($('poseHold').getAttribute('aria-pressed') !== 'true') playback.control('KeyP')
    const angle = delta === 0 ? 0 : clamp(Math.sin(handTime * 1.28) + delta, -1, 1)
    handTime = Math.asin(angle) / 1.28
  }
  area.onpointerdown = (e) => {
    if (e.target.closest('button')) return
    if (drag || e.button !== 0) return
    area.setPointerCapture(e.pointerId)
    if (sight.active) sight.aim(e)
    drag = { id: e.pointerId, x: e.clientX, y: e.clientY }
  }
  area.onpointermove = (e) => {
    if (!drag || e.pointerId !== drag.id) return
    if (sight.active) return sight.aim(e)
    if (!crew && carView === 6) {
      if (e.clientX !== drag.x) turnBy(((e.clientX - drag.x) * 3.4) / area.clientWidth)
      height = clamp(height + (e.clientY - drag.y) * 0.002, -0.02, 0.38)
      drag.x = e.clientX
      drag.y = e.clientY
      return
    }
    spin += (e.clientX - drag.x) * 0.009
    const interior = !crew && carView === 3
    height = clamp(
      height + (e.clientY - drag.y) * 0.0045,
      crew || interior ? -0.375 : 0.045,
      crew ? 0.565 : 1.07
    )
    if (interior) spin = clamp(spin, -1.33, 1.33)
    drag.x = e.clientX
    drag.y = e.clientY
    start = performance.now() + 3100
  }
  area.onlostpointercapture =
    area.onpointercancel =
    area.onpointerup =
      (e) => {
        if (e.pointerId === drag?.id) drag = null
      }
  function command(k) {
    if (playback.control(k)) return
    if (sight.active && sight.key(k)) return
    if (!crew && carView === 6 && ['KeyA', 'KeyD', 'KeyS'].includes(k))
      return turnBy(k === 'KeyS' ? 0 : k === 'KeyA' ? -0.18 : 0.18)
    if (k === 'ArrowLeft' || k === 'KeyA') step(-1)
    if (k === 'ArrowRight' || k === 'KeyD') step(1)
    if (k === 'Escape' || k === 'KeyG') finish(false)
    if (k === 'KeyH') inspectCrew(!crew)
    if (k === 'Enter') finish(true)
  }
  function draw(now, dt, motion) {
    if (!room || $('showroom').hidden || playback.reviewing) return
    dt = playback.tick(dt)
    if (!drag && motion && now - start > 2000 && !crew && !carView) spin += dt * 0.118
    const rect = area.getBoundingClientRect()
    const aspect = rect.width / rect.height
    const { camera, turntable, shadow } = room
    camera.aspect = aspect
    const focus = !crew && carView === 5
    room.scene.userData.occupant = focus
    const handle = !crew && carView === 6
    const spec = axles[selected]
    if (!crew && column) {
      const vehicle = turntable.children[0]
      const wheels = carView === 2
      handTime += dt
      const active = motion || drag || $('poseHold').getAttribute('aria-pressed') === 'true'
      const steer =
        active && (focus || handle || wheels || carView === 3)
          ? Math.sin(handTime * 1.28) * (handle ? 1 : 0.55)
          : 0
      steerColumn(column, spec, steer)
      spinWheels(vehicle, spec, Math.tan(steer * 0.41) / spec.wheelbase, wheels && motion ? dt * 0.83 : 0)
      if (!driving && (focus || handle || spec.bike || carView === 3 || crewKit().hasIsol())) {
        const seat = new T.Vector3(...spec.origin)
        const g = column.parent.parent,
          slot = climb ? 1 : classic ? 0 : 2
        driving = actors[slot] ??= crewKit().driver(g, seat, climb, classic)
        driving.torso.position.copy(seat)
        g.add(driving.torso)
      }
      if (driving) {
        driving.torso.visible = driving.ready
        driving.update(dt, steer, helmet, outfit, column)
      }
    }
    if (crew) {
      profession()
      const d = [3.67, 1.589, 0.884, 1.143, 1.204][frameIndex]
      const width = [pace === 4 ? 0.975 : 0.5, 0.405, 0.184, 0.152, 0.074][frameIndex]
      let span = [pace === 3 ? 1.35 : 1.19, 0.48, 0.235, 0.172, 0.061][frameIndex]
      let up = pace === 3 ? 1.052 : 0.877
      if (!frameIndex && rect.height < 480) {
        // Reserve the band occupied by the playback controls on a phone.
        const bottom = Math.min(0.29, 65 / rect.height),
          top = 0.072
        const height = pace === 3 ? 2.24 : 1.86
        span = Math.max(span, height / (2 * (1 - bottom - top)))
        up = height * 0.5 + Math.max(span, width / aspect) * (top - bottom)
      }
      camera.fov = (2 * Math.atan(Math.max(span, width / aspect) / d) * 180) / Math.PI
      previewT += dt
      let travel = null
      if (pace === 3) {
        const time = previewT
        const tick = ((time % 2.12) - 0.618) * 60
        const lead = Math.floor(time / 2.12) % 2 ? 1 : -1
        travel = { jump: tick < 0 || tick > totalJump ? null : { ...flightFrame(tick), lead } }
      }
      if (crew) inspect.root.position.x = 0
      if (pace === 4) {
        const time = previewT
        const tick = ((time % 1.337) - 0.318) * 60
        const side = Math.floor(time / 1.337) % 2 ? 1 : -1
        const dodge = tick > 0 && tick < evadeTicks ? dodgeFrame(tick, side) : null
        travel = { dodge }
        // Keep space for a leading arm on portrait displays.
        const u = clamp((tick - 4) / 22, 0, 1)
        inspect.root.position.x = (u * u * (3 - 2 * u) - 0.5) * 0.56 * side
      }
      const cue = expression === 3 ? radioCue(previewT) : null
      const aim = sight.active ? sight.tick(dt) : null
      if (aim) travel = { fixation: aim }
      if (cue) {
        updateCaption(cue)
        travel = { ...travel, voice: cue }
      }
      if (lab) {
        travel = {
          ...travel,
          lab: {
            ...lab,
            mood: expression < 3 ? [0, -1, 1][expression] : null,
            scan: lab.scanning ? previewT : null,
            time: previewT,
          },
        }
      }
      inspect.update(
        dt,
        [0, 2.35, 6.35, 5.33, 0][pace],
        0,
        helmet,
        cue?.expression ?? (aim ? -aim.interest * 0.24 : [0, -1, 1][expression]),
        cue?.gaze ?? aim?.look ?? [0, 0.45, -0.36][expression],
        cue?.jaw ?? lab?.jaw ?? 0,
        0,
        travel
      )
      turntable.rotation.y = spin
      if (frameIndex >= 2) {
        subjectPoint.set(
          0,
          frameIndex === 4 ? 0.001 : -0.008,
          frameIndex === 4 ? -0.081 : frameIndex === 3 ? -0.012 : -0.016
        )
        inspect.head.localToWorld(subjectPoint)
      } else if (frameIndex === 1) {
        subjectPoint.set(0, 0.397, -0.024)
        inspect.body.localToWorld(subjectPoint)
      } else subjectPoint.set(0, up, 0)
      camera.position.copy(subjectPoint)
      camera.position.z += d * Math.cos(height)
      camera.position.y += d * Math.sin(height)
      camera.lookAt(subjectPoint)
    } else if (focus) {
      const d = spec.bike ? 1.75 : 0.68
      wheelPoint.fromArray(spec.face)
      wheelPoint.y -= spec.bike ? 0.12 : 0.071
      wheelPoint.applyAxisAngle(upAxis, spin)
      camera.position.copy(wheelPoint)
      camera.position.z += d * Math.cos(height)
      camera.position.y += d * Math.sin(height)
      camera.fov =
        (Math.atan(Math.max(spec.bike ? 0.46 : 0.34, (spec.bike ? 0.51 : 0.39) / aspect) / d) * 360) /
        Math.PI
      camera.lookAt(wheelPoint)
    } else if (handle) {
      const d = spec.bike ? 0.43 : 0.41
      wheelPoint.fromArray(spec.hub)
      camera.position.copy(wheelPoint)
      camera.position.y += d * Math.sin(height + (spec.bike ? 0.84 : 0.3))
      camera.position.z += d * Math.cos(height + (spec.bike ? 0.84 : 0.3))
      camera.lookAt(wheelPoint)
      camera.fov = (Math.atan(Math.max(0.253, (spec.bike ? 0.45 : 0.31) / aspect) / d) * 360) / Math.PI
    } else if (carView === 3) {
      camera.fov = clamp((Math.atan(1.228 / aspect) * 360) / Math.PI, 70, 100)
      camera.position.fromArray(spec.eye)
      camera.position.x += spec.bike ? 0 : 0.128
      camera.rotation.set(-height, -spin, 0, 'YXZ')
    } else if (carView) {
      const wheel = carView === 2,
        front = carView === 1
      const span = wheel ? spec.radius * 1.81 : spec.height * 0.82
      const width = wheel ? spec.radius * 2.25 : spec.width * 0.94
      const d = wheel ? 1.86 : spec.length > 7 ? 6.4 : 4.25
      wheelPoint
        .set(
          wheel ? -spec.frontTrack : 0,
          wheel ? spec.radius + 0.056 : spec.height * 0.5,
          wheel ? spec.front : (front ? -1 : 1) * spec.length * 0.43
        )
        .applyAxisAngle(upAxis, spin)
      camera.position.copy(wheelPoint)
      camera.position.z += d * Math.cos(height)
      camera.position.y += d * Math.sin(height)
      camera.fov = (Math.atan(Math.max(span, width / aspect) / d) * 360) / Math.PI
      camera.lookAt(wheelPoint)
    } else {
      const big = spec.length > 7
      const d = big ? 14 : spec.bike ? 4.5 : Math.min(7.15, 4.42 / Math.max(0.001, Math.sin(height)))
      const mid = spec.bike ? 0.84 : spec.height * 0.51
      const size = spec.bike ? 1.47 : spec.length * 0.5 + 0.78
      camera.fov =
        (2 *
          Math.atan(
            Math.max(size / aspect, mid + 0.88 + Math.sin(height) * size * 0.52, big ? 3.74 : 0) / d
          ) *
          180) /
        Math.PI
      camera.position.set(0, mid + Math.sin(height) * d, Math.cos(height) * d)
      camera.lookAt(0, mid, 0)
    }
    const close = crew && (!!lab || frameIndex >= 1 || climb)
    const large = !crew && spec.length > 7
    room.shell.scale.setScalar(large ? 2.35 : 1)
    room.scene.fog.near = large ? 20 : 9
    room.scene.fog.far = large ? 49 : 27
    room.shell.visible = !close
    room.sweep.visible = close
    room.shadow.visible = !close || (crew && frameIndex === 0)
    if (close) {
      const distance = frameIndex === 0 ? 5.6 : 4
      const edge = Math.tan((Math.PI * camera.fov) / 360) * distance
      room.sweep.quaternion.copy(camera.quaternion)
      room.sweep.position
        .copy(camera.position)
        .addScaledVector(camera.getWorldDirection(new T.Vector3()), distance)
      room.sweep.scale.set(edge * Math.max(1, aspect) * 1.001, edge * 1.001, 1)
    }
    const [key, rim, fill] = room.lamps
    key.position.set(...(crew ? [4.6, 6.7, 6.92] : [6, 12, 3]))
    key.intensity = crew ? 2.32 : 2.43
    rim.position.set(...(crew ? [-5, 3, -3] : [-8, 6, -4]))
    rim.intensity = crew ? 2.55 : 2.03
    fill.position.set(...(crew ? [-4, 1.8, 6.7] : [2, 3, -7]))
    fill.color.setHex(crew ? 0xffeee5 : 0xffb6ae)
    fill.intensity = crew ? 1.4 * (lab?.light ?? 1) : 1.24
    camera.updateProjectionMatrix()
    turntable.rotation.y = !crew && (carView === 3 || handle) ? 0 : spin
    shadow.rotation.set(-Math.PI / 2, 0, spin, 'YXZ')
    renderer.setViewport(0, innerHeight - rect.bottom, rect.width, rect.height)
    renderer.info.reset()
    renderer.render(room.scene, camera)
    playback.capture(renderer, room, rect, crew ? 'Isol' : spec.key)
  }
  return {
    enter,
    command,
    draw,
    previewWheel() {
      carFraming(6)
    },
    previewCharacter(studio) {
      if (!crew) return
      helmet = false
      if (studio === 'lab' || studio === 'closet') {
        toggleLab(true)
        if (studio === 'closet') switchTab('closet')
        return
      }
      fit(studio === 'ascent')
      if (studio === 'gear') pace = 1
      if (studio === 'motion') {
        pace = 3
        previewT = 0.914
        playback.control('KeyL')
        playback.control('KeyL')
      }
      if (studio === 'unit') {
        pace = 0
        expression = 0
      }
      if (studio === 'radio') expression = 3
      if (studio === 'gaze') expression = 4
      frameIndex =
        studio === 'eyes'
          ? 4
          : studio === 'gaze' || studio === 'isol' || studio === 'motion' || studio === 'radio'
            ? 3
            : 0
      if (!climb) {
        spin = Math.PI + (studio === 'gear' ? 0.667 : 0.193)
        height = 0.013
      }
      if (expression === 4) {
        spin = Math.PI
        height = 0
      }
      mark()
    },
    get display() {
      return room?.turntable.children[0]
    },
    get inspecting() {
      return crew ? inspect : null
    },
    get open() {
      return !$('showroom').hidden
    },
  }
}
