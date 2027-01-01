import { isLook } from './isol-looks.js'
import { applyInvitation } from './ride.js'
import { display } from './display.js'
import { streetSites, avenueProps } from './transit-layout.js'
import { prime } from './prime.js'
import { westSurvey } from './west.js'
import { roadView } from './road-view.js'
import { doubleTurn } from './sidestep.js'
import { updateEnvironment, timeNames, rainNames } from './weather.js'
import { readEcho, endingShot } from './story-stops.js'
import { operateRadio, terminalShot } from './field.js'
import { trafficLights } from './traffic-lights.js'
import { walkCamera } from './foot-camera.js'
import { solid as blocked } from './clearance.js'
import * as T from 'three'
import { shelter, onWheels, owner } from './story-stops.js'

import { fleet, installVehicle, selectPaint } from './vehicles.js'
import { takeVehicle } from './vehicle-cache.js'
import { mixer } from './audio.js'
import details from '../data/details.json' with { type: 'json' }
import register from '../data/register.json' with { type: 'json' }
import mapData from '../data/corridor.json' with { type: 'json' }
import districtData from '../data/district.json' with { type: 'json' }
import footpathData from '../data/footpaths.json' with { type: 'json' }
import { firstStreet } from './first-street.js'
import characterCredit from '../public/licenses/Characters.txt'
import dataCredit from '../public/licenses/Data.txt'
import threeCredit from '../public/licenses/Three.txt'
import uiCredit from '../public/licenses/Pretendard.txt'
import speedCredit from '../public/licenses/Barlow.txt'
import binary from './sim.wasm'
import { stepTime, clamp } from './sim.js'
import { thumbPad } from './thumb-pad.js'
import { area, center, fillBuildings, buildings } from './world.js'
import { Session, badges, gates, relay, distance, angleDelta } from './session.js'
import { crewGate } from './crew-gate.js'
import { traffic } from './motorpool.js'
import { actorPool, meetOnFoot } from './cast.js'
import { pedestrians } from './crowd.js'
import { gardenY, gardenFrame, atGrove, upstairs } from './grove-plan.js'
import { plazaY, stairFrame } from './square-plan.js'
import { curbY, population } from './footpaths.js'
import { nightShuttle } from './mission-vehicle.js'
import { missionScenery } from './signals.js'
import { readCheckpoint, restore, whereSaved } from './progress.js'
import { episodeHUD, updatePanel, showPortraits } from './comms.js'
import { stationBay, trace, lamps, screens } from './episode.js'
import { drawMap, installAtlas, refreshMap, cabinMap } from './map.js'
import { inAtrium } from './steel-plan.js'
import { currentStreet } from './road-index.js'
import { updateTrip } from './trip.js'
import driveGrid from '../data/drive-grid.json' with { type: 'json' }
const boot = window.sceneBoot
boot(2, '삼성역과 도로를 준비하는 중')
const launchParams = new URLSearchParams(location.search)
const { renderer, camera, canvas, lite, touch, painted } = display()
const $ = (id) => document.getElementById(id)
const text = (id, value) => {
  if ($(id).textContent !== value) $(id).textContent = value
}
$('licenses').textContent = [dataCredit, characterCredit, threeCredit, uiCredit, speedCredit].join('\n\n')
// Never serialize a partially populated map. While only the first layer is
// ready, the existing link still points at the complete district file.
function prepareDistrict() {
  if (!$('credits').open || districtData.layer || $('district').href.startsWith('blob:')) return
  $('district').href = URL.createObjectURL(
    new Blob([JSON.stringify(districtData)], { type: 'application/json' })
  )
}
$('credits').ontoggle = () => {
  if ($('credits').open && !$('footpathFile').href.startsWith('blob:')) {
    if (!mapData.west)
      $('download').href = URL.createObjectURL(
        new Blob([JSON.stringify(mapData)], { type: 'application/json' })
      )
    // The online survey loses its west marker after installation.
    // Only a self-contained HTML file needs the JSON from the 3D module.
    if (!$('runtime').dataset.grove)
      kit.garden.request().then(({ survey }) => {
        $('groveFile').href = URL.createObjectURL(
          new Blob([JSON.stringify(survey)], { type: 'application/json' })
        )
      })
    $('gridFile').href =
      driveGrid.url ||
      URL.createObjectURL(new Blob([JSON.stringify(driveGrid)], { type: 'application/json' }))
    $('footpathFile').href = URL.createObjectURL(
      new Blob([JSON.stringify(footpathData)], { type: 'application/json' })
    )
    $('registerFile').href =
      register.url ||
      URL.createObjectURL(new Blob([JSON.stringify(register)], { type: 'application/json' }))
    $('detailsFile').href =
      details.url || URL.createObjectURL(new Blob([JSON.stringify(details)], { type: 'application/json' }))
  }
  prepareDistrict()
}
let motion = !matchMedia('(prefers-reduced-motion: reduce)').matches
const pressed = new Set(),
  touchPressed = new Set()
let paused = false,
  audioOn = false,
  quality = lite ? 0 : touch ? 1 : 2,
  auto = !lite,
  fps = 60,
  frameTime = 0,
  frameCount = 0,
  low = 0,
  notice,
  cameraMode = 0
let keys = new Set(),
  pointers = new Map(),
  orbit = 0,
  drag = null,
  dragX = 0,
  dragY = 0,
  tilt = 0,
  mapTimer = 0
const toast = (msg) => {
  text('toast', msg)
  $('toast').classList.add('show')
  clearTimeout(notice)
  notice = setTimeout(() => $('toast').classList.remove('show'), 2300)
}
function save(g, choice) {
  if (choice === 'vehicle') {
    delete seasonal.car
    delete seasonal.paint
  }
  try {
    localStorage.setItem('nightline-paper', JSON.stringify([g.paperBest, g.paperReplies, g.summerBest]))
    localStorage.setItem(
      'nightline-echo',
      JSON.stringify({ best: g.echoBest, score: g.echoScore, point: g.echoSave })
    )
    localStorage.setItem('blackout-1', JSON.stringify([g.earned, g.best, g.record, g.bests]))
    localStorage.setItem('blackout-bori', JSON.stringify([g.rescueBest, g.rescueSave]))
    localStorage.setItem('blackout-journey', JSON.stringify(g.resumeData))
    localStorage.setItem('blackout-ratings', JSON.stringify(g.ratings))
    localStorage.setItem(
      'blackout-prefs',
      JSON.stringify({
        motion,
        steer: g.steeringAssist,
        lighting: seasonal.lighting ?? g.lighting,
        precip: seasonal.precip ?? g.precip,
        helmet: g.helmet !== false,
        climb: !!g.climb,
        classic: !!g.classic,
        outfit: g.outfit,
        car: seasonal.car ?? g.vehicleId,
        paint: seasonal.paint ?? g.paint,
      })
    )
  } catch {}
}
const mix = mixer(toast)
const game = new Session(binary, save, toast, mix.event)
game.lighting = 0
game.precip = 0
try {
  const [score, answers, album] = JSON.parse(localStorage.getItem('nightline-paper') || '[]')
  if (Number.isInteger(album) && album >= 0 && album <= 1000) game.summerBest = album
  if (Number.isInteger(score) && score >= 0 && score <= 1000) game.paperBest = score
  if (Number.isInteger(answers) && answers >= 0 && answers <= 3) game.paperReplies = answers
} catch {}
try {
  const echoData = JSON.parse(localStorage.getItem('nightline-echo') || '{}')
  if (Number.isFinite(echoData.best) && echoData.best > 0) game.echoBest = echoData.best
  if (Number.isInteger(echoData.score) && echoData.score <= 100 && echoData.score > 0)
    game.echoScore = echoData.score
  game.echoSave = readEcho(echoData.point)
} catch {}
try {
  const [earned, best, record, bests] = JSON.parse(localStorage.getItem('blackout-1') || '[]')
  game.earned = earned | 0
  game.best = Number(best) || 0
  game.record = Number(record) || 0
  const ratings = JSON.parse(localStorage.getItem('blackout-ratings') || '{}')
  for (let name of ['escort', 'decoy']) {
    if (Number.isFinite(bests?.[name]) && bests[name] > 0) game.bests[name] = bests[name]
    if (Number.isFinite(ratings?.[name])) game.ratings[name] = ratings[name]
  }
  const [bestSide, savedSide] = JSON.parse(localStorage.getItem('blackout-bori') || '[]')
  if (Number.isFinite(bestSide) && bestSide > 0) game.rescueBest = bestSide
  if (savedSide?.version === 1) game.rescueSave = savedSide
  game.resumeData = readCheckpoint(JSON.parse(localStorage.getItem('blackout-journey') || 'null'))
  const prefs = JSON.parse(localStorage.getItem('blackout-prefs') || '{}')
  if (
    ['sport', 'tee'].includes(prefs.outfit?.top) &&
    ['base', 'leggings', 'denim', 'skirt'].includes(prefs.outfit?.bottom) &&
    !prefs.climb &&
    !prefs.classic
  )
    game.outfit = { top: prefs.outfit.top, bottom: prefs.outfit.bottom }
  if (!prefs.climb && !prefs.classic && isLook(prefs.outfit?.look))
    game.outfit = { look: prefs.outfit.look }
  if (Number.isInteger(prefs.lighting) && timeNames[prefs.lighting]) game.lighting = prefs.lighting
  if (Number.isInteger(prefs.precip) && rainNames[prefs.precip]) game.precip = prefs.precip
  installVehicle(game, prefs.car)
  game.climb = prefs.climb === true
  game.classic = !game.climb && prefs.classic === true
  game.helmet = !game.climb && !game.classic && prefs.helmet === true
  for (let i = 0; i < fleet.length; i++) {
    const color = prefs.paint?.[i]
    if (Number.isInteger(color) && fleet[i].colors[color]) game.paint[i] = color
  }
  if (typeof prefs.motion === 'boolean') motion = prefs.motion
  if (typeof prefs.steer === 'boolean') game.steeringAssist = prefs.steer
} catch {}
const seasonal = applyInvitation(game, launchParams)
const { scene, render, drawSkyline, updateCity } = firstStreet()
const west = westSurvey(mapData, function* (rows) {
  performance.mark('west-start')
  fillBuildings(rows)
  yield 'index'
  yield* updateCity.extend()
  refreshMap()
  yield 'map'
  performance.mark('west-ready')
})
let retries = 0,
  retryHandle
async function fillDistrict() {
  if (!districtData.layer) return
  clearTimeout(retryHandle)
  await drawSkyline.extend()
  if (!districtData.layer) {
    window.removeEventListener('online', fillDistrict)
    prepareDistrict()
  } else if (drawSkyline.status().state === 'partial' && retries++ < 2)
    retryHandle = setTimeout(fillDistrict, 2200 * retries)
}
boot(3, '차량과 교통을 준비하는 중')
prime(renderer, scene, camera, quality)
const vehicles = [],
  updateLights = trafficLights(scene),
  updateTraffic = traffic(scene),
  people = population(),
  actors = actorPool(),
  updatePeds = pedestrians(scene, people, actors),
  updateBus = nightShuttle(scene),
  updateBeacons = missionScenery(scene)
let walker = null,
  activeFrame = false
// Only pause once the first frame has reached the canvas.
canvas.addEventListener('webglcontextlost', (e) => {
  e.preventDefault()
  clearInput()
  $('loading').hidden = false
  $('loading').querySelector('span').textContent = '그래픽을 다시 연결하는 중입니다.'
  $('lite').hidden = $('resumeLoad').hidden = false
})
canvas.addEventListener('webglcontextrestored', () => {
  if (activeFrame) $('loading').hidden = true
  last = performance.now()
})
const kit = crewGate({
  west,
  hold() {
    const wasPaused = paused
    clearInput()
    paused = true
    audioState()
    return wasPaused
  },
  restore(wasPaused) {
    paused = wasPaused
    clearInput()
    last = performance.now()
    audioState()
  },
})
// Consult the loader only when an optional story is active. A late or
// failed import cannot replace the module the player actually resumed.
Object.defineProperty(game, 'gardenRules', { get: () => kit.garden.current?.rules })
Object.defineProperty(game, 'stories', { get: () => kit.current?.stories })
Object.defineProperty(game, 'driverRig', {
  get: () =>
    kit.current?.hasIsol() || game.vehicle.fit.bike || game.outfit || cameraMode === 3
      ? kit.current?.driver
      : null,
})
const waitingForIsol = $('isolStatus')
waitingForIsol.onclick = () => walker?.retry()
const walkers = new Map()
function ensureWalker() {
  const climb = !!game.climb
  const classic = !climb && !!game.classic
  const gear = climb ? 'ascent' : classic ? 'work' : 'unit'
  if (!walker || walker.climb !== climb || walker.classic !== classic) {
    if (walker) walker.root.visible = false
    if (!walkers.has(gear)) walkers.set(gear, kit.current.runner(climb, classic))
    walker = walkers.get(gear)
    walker.root.visible = false
    scene.add(walker.root)
  }
  walker.outfit(game.outfit)
  return walker
}
performance.mark('traffic')
function getVehicle(id, build = true) {
  if (!build) return vehicles[id]
  if (!vehicles[id]) {
    const v = (vehicles[id] = takeVehicle(id, cabinMap))
    v.root.visible = false
    v.paint.color.setHex(selectPaint(id, game.paint[id]))
    scene.add(v.root)
  }
  return vehicles[id]
}

let player = getVehicle(game.vehicleId)
performance.mark('vehicle')
if (painted !== player && player.loaded) prime(renderer, scene, camera, quality, player.root)
const stepHeight = (x, z) => (z < 610 ? gardenY(x, z) : plazaY(x, z))
let drawGarden, drawCourtyard, drawEcho, drawPaper, drawSteel, drawSummer, drawPace
let garage, castSheet
function getGarage() {
  if (!kit.current) return null
  return (garage ??= kit.current.createGarage(
    renderer,
    game,
    getVehicle,
    () => kit.current,
    (commit, crew, gear) => {
      player.root.visible = false
      player = getVehicle(game.vehicleId)
      if (game.stage === 5 && game.pace && game.pace.car !== game.vehicleId) kit.current.openPace(game)
      if (touch && quality > 0) resize()
      resume()
      if (commit && crew)
        toast(
          '한이솔  ·  ' +
            (game.climb
              ? '등강복'
              : game.classic
                ? '기존 작업복'
                : game.outfit
                  ? '관찰실 의상'
                  : game.helmet
                    ? '기동복 · 헬멧'
                    : '기동복 · 이어셋')
        )
      else if (commit)
        toast(
          game.vehicle.name +
            '  ·  ' +
            game.vehicle.colors[game.paint[game.vehicleId]][0] +
            (gear ? '　/　' + gear : '')
        )
    }
  ))
}
function openGarage(crew = false, showId, pair = false) {
  if (!kit.current) return kit.run(() => openGarage(crew, showId, pair))
  clearInput()
  if ($('panel').open) $('panel').close()
  paused = true
  audioState()
  getGarage().enter(crew, showId, pair)
  if (touch && quality > 0) resize()
}
$('garageBtn').onclick = () => openGarage()
$('operatorBtn').onclick = () => openGarage(true)
$('labBtn').onclick = function enterLab() {
  if (!kit.current) return kit.run(enterLab)
  openGarage(true)
  garage.previewCharacter('lab')
}
function openCast(id = actors.current?.id) {
  if (!kit.current) return kit.run(() => openCast(id))
  clearInput()
  $('panel').close()
  paused = true
  audioState()
  castSheet ??= kit.current.castView(renderer, actors, (person) => {
    if (touch && quality > 0) resize()
    resume()
    if (!person) return
    if (person.rescue)
      return kit.run(
        () => game.startSide(),
        () => panel(),
        true
      )
    const a = people[person.path]
    kit.run(
      () => {
        meetOnFoot(game, a, t)
        cameraMode = 2
      },
      () => panel(),
      a.homeZ < 1950
    )
  })
  castSheet.enter(id)
  if (touch && quality > 0) resize()
}
$('castBtn').onclick = () => openCast()
$('boriBtn').onclick = () => openCast('bori')
const ring = new T.Mesh(
  new T.RingGeometry(0.9, 1, 64),
  new T.MeshBasicMaterial({ color: 0xcdff51, side: T.DoubleSide, transparent: true, opacity: 0.86 })
)
ring.rotation.x = -Math.PI / 2
scene.add(ring)
const arch = new T.Group()
for (const s of [-1, 1]) {
  const pillar = new T.Mesh(
    new T.CylinderGeometry(0.105, 0.175, 5, 9),
    new T.MeshBasicMaterial({ color: 0xcdff50 })
  )
  pillar.position.set(s * 3.6, 2.5, 0)
  arch.add(pillar)
  for (let k = 0; k < 4; k++) {
    let m = new T.Mesh(new T.BoxGeometry(0.58, 0.19, 0.24), new T.MeshBasicMaterial({ color: 0xdfff66 }))
    m.position.set(s * (3.6 - 0.23), 1.1 + k * 0.86, 0)
    arch.add(m)
  }
}
const topBar = new T.Mesh(new T.BoxGeometry(7.46, 0.15, 0.22), new T.MeshBasicMaterial({ color: 0xcaff50 }))
topBar.position.y = 5
arch.add(topBar)
scene.add(arch)
const target = new T.Vector3()
function measureMap() {
  const r = $('mapblock').getBoundingClientRect()
  if (r.width > 0 && r.height > 0)
    document.documentElement.style.setProperty('--mini-space', Math.ceil(innerHeight - r.top) + 'px')
}
if (typeof ResizeObserver !== 'undefined') new ResizeObserver(measureMap).observe($('mapblock'))
function resize() {
  measureMap()
  // On touch screens the road uses a low-cost buffer without hardware
  // anti-aliasing. Subpixel headset wires and flyaways need more than one
  // sample while inspecting. Retain the same total mobile pixel cap.
  const dpr =
    touch && (garage?.open || castSheet?.open) && quality > 0
      ? 2
      : Math.min(devicePixelRatio, quality === 2 ? 1.7 : 1.25)
  const cap = [860000, 1440000, 2800000][quality]
  renderer.setPixelRatio(Math.min(dpr, Math.sqrt(cap / (innerWidth * innerHeight))))
  renderer.setSize(innerWidth, innerHeight, false)
  camera.aspect = innerWidth / innerHeight
  camera.updateProjectionMatrix()
}
resize()
addEventListener('resize', resize)
function audioState() {
  $('speaker').setAttribute('href', audioOn ? '#volume' : '#mute')
  $('sound').setAttribute('aria-label', audioOn ? '소리 끄기' : '소리 켜기')
  mix.state(audioOn, paused)
}
$('sound').onclick = () => {
  audioOn = !audioOn
  audioState()
}
$('fullscreen').onclick = async () => {
  try {
    if (document.fullscreenElement) await document.exitFullscreen()
    else await document.documentElement.requestFullscreen()
  } catch {
    toast('이 브라우저에서는 전체 화면을 지원하지 않습니다')
  }
}
const tapTurn = doubleTurn()
let evade = 0
const stick = thumbPad({
  game,
  heading: () => heading + orbit,
  ready: () => activeFrame && !paused && !game.interaction && !garage?.open,
  pulse: (k) => touchPressed.add(k),
  reset: clearTouch,
})
function clearInput() {
  tapTurn(0, 0)
  evade = 0
  keys.clear()
  pressed.clear()
  clearTouch()
}
// Orientation and CSS breakpoints invalidate pointer coordinates. Physical
// keys keep their ownership until keyup, blur, a menu, or a true pause.
function clearTouch() {
  touchPressed.clear()
  pointers.clear()
  stick.cancel()
  drag = null
  document.querySelectorAll('.held').forEach((b) => b.classList.remove('held'))
}
// Share the public entry even from a local file, a preview or a debug URL.
// A denied clipboard permission must leave a selectable, visible address.
const shareGame = $('shareGame')
const address = document.querySelector('meta[property="og:url"]').content
const shareLabel = shareGame.querySelector('span')
let shareTimer,
  shareRequest = 0
function resetShare() {
  shareRequest++
  clearTimeout(shareTimer)
  $('copyManually').hidden = true
  shareLabel.textContent = '링크 복사'
  $('copyMission').textContent = '촬영 링크 복사'
  if ($('paceShare'))
    $('paceShare').textContent = $('shareTrace')?.checked === false ? '짧은 링크 복사' : '도전 링크 복사'
}
shareGame.onclick = () => copyAddress(address, shareLabel)
$('copyMission').onclick = (e) => copyAddress(e.currentTarget.dataset.link, e.currentTarget)
async function copyAddress(url, target) {
  resetShare()
  const request = shareRequest
  try {
    await navigator.clipboard.writeText(url)
    if (shareRequest !== request) return
    target.textContent = '복사 완료'
    shareTimer = setTimeout(resetShare, 2200)
  } catch {
    if (shareRequest !== request) return
    const field = $('publicAddress')
    $('copyManually').hidden = false
    field.value = url
    field.focus()
    field.select()
  }
}
$('publicAddress').onclick = (e) => e.currentTarget.select()
function panel(mode = 'pause', heightMode = false) {
  if (mode === 'map' && !west.current) return kit.run(() => panel(mode, heightMode), undefined, true)
  paused = true
  clearInput()
  audioState()
  const map = mode === 'map'
  resetShare()
  shareGame.hidden = map
  $('settings').hidden = map
  $('atlas').hidden = !map
  $('panel').classList.toggle('wide', map)
  $('panel').querySelector('h2').textContent = map
    ? '테헤란로 지도'
    : mode === 'end'
      ? '임무 완료'
      : mode === 'badges'
        ? '획득 배지'
        : '일시정지'
  text(
    'story',
    mode === 'end'
      ? '통신망이 다시 연결됐습니다. 기록 ' +
          game.time.toFixed(1) +
          '초  ·  최고 기록 ' +
          game.best.toFixed(1) +
          '초. 이제 자유롭게 달릴 수 있습니다.'
      : '퇴근길 정전으로 219번과 연락이 끊겼습니다. 복구 기사 한이솔이 되어 동생 별이 탄 셔틀을 찾으세요.'
  )
  if (mode === 'end' && game.trialResult) {
    $('panel').querySelector('h2').textContent = '기록 도전 완료'
    text(
      'story',
      '게이트 ' +
        game.hits +
        ' / 10 통과  ·  주행 ' +
        game.time.toFixed(1) +
        '초 + 벌점 ' +
        game.penalties +
        '초 = ' +
        game.score.toFixed(1) +
        '초. 최고 기록 ' +
        game.record.toFixed(1) +
        '초'
    )
  }
  text('quality', '화질 ' + (auto ? '자동' : ['낮음', '보통', '높음'][quality]))
  text(
    'stats',
    Math.round(fps) +
      ' FPS  ·  ' +
      game.sim.mode +
      '  ·  ' +
      canvas.width +
      ' × ' +
      canvas.height +
      '  ·  ' +
      renderer.info.render.calls +
      ' draws'
  )
  stick.guide()
  text('lighting', '시간대 · ' + timeNames[game.lighting])
  text('precip', '비 · ' + rainNames[game.precip])
  text('assist', '조향 보조 ' + (game.steeringAssist ? '켜짐' : '꺼짐'))
  text('lowmotion', motion ? '화면 효과 켜짐' : '화면 효과 줄임')
  $('summerMission').hidden = mode === 'badges' || mode === 'map'
  $('summerMission').querySelector('small').textContent =
    game.summer?.phase === 'done' ? '다시 촬영' : '유리홀 촬영'
  if (mode === 'pause' && game.stage === 9)
    text(
      'story',
      '수조를 따라 좌우로 걸으며 두 빛을 겹치세요. 천천히 움직이려면 정밀이나 Space를 누르세요. 초점이 맞으면 촬영이나 E로 찍습니다. 사진이 마음에 들지 않으면 다시 찍을 수 있어요.'
    )
  $('paperMission').hidden = mode === 'badges' || mode === 'map'
  $('paperMission').querySelector('small').textContent =
    game.paper?.phase === 'done' ? '다시 도전' : '광장 달리기'
  if (mode === 'pause' && game.stage === 8)
    text(
      'story',
      '광장에서 자동으로 달립니다. 좌우를 한 번 눌러 이동하고 노란 선 앞에서 도약하세요. 아래 방향이나 S를 누르면 느려집니다. 열 조각 중 일곱 개를 모으면 편지를 읽을 수 있습니다.'
    )
  $('echoMission').hidden = mode === 'badges' || mode === 'map'
  $('echoMission').querySelector('small').textContent =
    game.echo?.phase === 'done' ? '다시 도전' : '발신차 추적'
  $('continueEcho').hidden = mode !== 'pause' || !game.echoSave
  if (game.echoSave) text('continueEcho', '유령 주파수 이어하기　·　기록 ' + game.echoSave.index + '/3')
  if (mode === 'pause' && game.stage === 7)
    text(
      'story',
      '보라색 발신차 뒤 12~51m에서 접속하세요. 옆 차로로 추월해 기록 3개를 복구합니다. 접속 직후 바로 방향을 바꿔 정밀 복사에 두 번 성공하면 두 곳에 전력을 보낼 수 있습니다.'
    )
  if (mode === 'pause' && game.stage === 6)
    text(
      'story',
      '모퉁이에서 안내 방향을 짧게 누르세요. 사진관에서 내린 뒤 발자국을 따라가 보리에게 손을 내밀어 주세요.'
    )
  $('continueSide').hidden = mode !== 'pause' || !game.rescueSave
  $('sideMission').hidden = mode === 'badges' || mode === 'map'
  $('sideMission').querySelector('small').textContent =
    game.rescue?.phase === 'done' ? '다시 도전' : '보리 찾기'
  $('continueRun').hidden = mode !== 'pause' || !game.resumeData
  if (game.resumeData) text('continueRun', '저장 지점에서 시작　' + whereSaved(game.resumeData))
  updatePanel(game, mode)
  $('cam').hidden = game.stage === 9
  kit.current?.summerPanel(game, mode)
  kit.current?.pacePanel(game, mode, {
    begin: beginPace,
    copy: copyAddress,
    cancelCopy: resetShare,
    address,
    lite,
  })
  if (map) {
    text(
      'maphint',
      game.stage === 4
        ? '길이나 역 이름을 누르면 안내합니다. 두 손가락이나 휠로 확대하고 드래그해 둘러보세요.'
        : game.stage === 9
          ? '포스코사거리 유리홀에서 수조를 따라 걸어 보세요.'
          : game.stage === 8
            ? '삼성역 광장에 흩어진 별의 편지를 모으세요.'
            : game.stage === 7
              ? '역삼역에서 삼성역으로 이동 중입니다. 보라색 발신차를 추월해 기록 3개를 복구하세요.'
              : game.stage === 6
                ? '역삼역에서 출발해 사진관 골목을 찾은 뒤 언주로를 돌아 정류장에 도착합니다.'
                : game.stage === 5
                  ? '역삼역에서 삼성역까지 연두색 게이트 10개를 통과하세요.'
                  : '삼성역에서 선릉역을 거쳐 역삼역까지 이동합니다. 아래 역 이름으로 지도를 확대하세요.'
    )
  }
  if (!$('panel').open) $('panel').showModal()
  if (map) showAtlas(heightMode)
  $('panel').scrollTop = 0
}
function resume() {
  resetShare()
  $('panel').close()
  paused = false
  last = performance.now()
  audioState()
  clearInput()
}
$('panel').oncancel = (e) => {
  e.preventDefault()
  resume()
}
$('resume').onclick = $('close').onclick = resume
$('menu').onclick = () => {
  if (!paused) panel()
}
// Secondary fingers do not generate a compatibility click in mobile browsers.
$('menu').onpointerdown = (e) => {
  if (e.pointerType === 'touch' && !e.isPrimary && !paused) {
    e.preventDefault()
    panel()
  }
}
$('medals').onclick = () => panel('badges')
function beginPace(mode = 'line') {
  if (!kit.current) return kit.run(() => beginPace(mode))
  if (!west.current) return kit.run(() => beginPace(mode), undefined, true)
  clearTimeout(notice)
  $('toast').classList.remove('show')
  kit.current.openPace(game, mode)
  resume()
}
$('trial').onclick = () => beginPace()
for (const [i, button] of [...$('paperChoices').children].entries()) {
  button.onclick = () => {
    if (!paused && game.stage === 8 && game.paper.phase === 'choice') game.paper.choice = i ? 1 : -1
  }
}
$('summerMission').onclick = () => {
  kit.current.openSummer(game)
  resume()
}
$('retake').onclick = () => {
  if (!paused && game.stage === 9) game.recover()
}
$('paperMission').onclick = () => {
  game.startPaper()
  resume()
}
$('echoMission').onclick = () => {
  game.startEcho()
  resume()
}
$('continueEcho').onclick = () => {
  game.startEcho(game.echoSave)
  resume()
}
$('sideMission').onclick = () => {
  game.startSide()
  resume()
}
$('continueSide').onclick = () => {
  if (game.stories.loadSide(game, game.rescueSave)) resume()
  else toast('이 저장 위치를 불러올 수 없습니다')
}
$('continueRun').onclick = () => {
  if (restore(game, game.resumeData)) {
    resume()
    toast('저장 지점에서 다시 시작합니다')
  }
}
$('restart').onclick = () => {
  game.newRun()
  resume()
}
for (const [id, visit] of [
  ['squareVisit', 'visitPlaza'],
  ['steelVisit', 'visitSteel'],
  ['groveVisit', 'visitGrove'],
  ['glassVisit', 'visitGlass'],
]) {
  $(id).onclick = () => {
    game[visit]()
    resume()
  }
}
$('free').onclick = () => {
  game.newRun(true)
  resume()
  toast('자유 주행  ·  지도를 눌러 목적지를 지정하세요')
}
// Keep the current route intact until a playable character is available.
for (const id of [
  'squareVisit',
  'steelVisit',
  'groveVisit',
  'glassVisit',
  'summerMission',
  'paperMission',
  'echoMission',
  'continueEcho',
  'sideMission',
  'continueSide',
  'continueRun',
]) {
  const action = $(id).onclick
  $(id).onclick = () => {
    if (['paperMission', 'squareVisit', 'summerMission'].includes(id)) kit.run(action)
    else if (id === 'groveVisit') kit.run(action, undefined, 'garden')
    else kit.run(() => kit.run(action), undefined, true)
  }
}
const showAtlas = installAtlas(game, resume, toast)
$('minibtn').onclick = $('bigmap').onclick = () => panel('map')
function changeView(driver = false) {
  cameraMode = driver && !game.walk ? (cameraMode === 3 ? 0 : 3) : (cameraMode + 1) % (game.walk ? 3 : 4)
  orbit = tilt = 0
  if (cameraMode === 3) {
    clearTimeout(notice)
    $('toast').classList.remove('show')
    text('toast', '운전석 시점')
    return
  }
  toast(['기본 시점', '넓게 보기', game.walk ? '어깨 너머' : '낮은 추적 시점'][cameraMode])
}
$('viewBtn').onclick = () => changeView()
$('cam').onclick = () => {
  changeView()
  resume()
}
$('quality').onclick = () => {
  if (auto) {
    auto = false
    quality = 2
  } else if (quality === 0) {
    auto = true
    quality = touch ? 1 : 2
  } else quality--
  low = 0
  resize()
  panel()
}
for (const [k, name, opts] of [
  ['lighting', '시간대', timeNames],
  ['precip', '비', rainNames],
]) {
  $(k).onclick = () => {
    delete seasonal[k]
    game[k] = (game[k] + 1) % opts.length
    text(k, name + ' · ' + opts[game[k]])
    save(game)
  }
}
$('assist').onclick = () => {
  game.steeringAssist = !game.steeringAssist
  save(game)
  panel()
}
$('lowmotion').onclick = () => {
  motion = !motion
  save(game)
  panel()
}
function operate() {
  if (!kit.current && !game.walk && game.speed <= 8 && game.stage < 5) return kit.run(operate)
  const before = game.interaction
  tapTurn(0, 0)
  evade = 0
  game.action()
  if (before !== game.interaction || game.grove?.film) clearInput()
}
function selectRoute(route) {
  game.choose(route)
  clearInput()
}
$('skipCall').onclick = () => {
  if ((endingShot(game.echo) || game.grove?.film) && !paused) operate()
}
$('escort').onclick = () => selectRoute('escort')
$('decoy').onclick = () => selectRoute('decoy')
$('lock').onclick = operate
function disengage() {
  game.interaction = null
  clearInput()
}
$('leave').onclick = disengage
function replay(opposite) {
  const route = game.mission.route
  game.startReplay(opposite ? (route === 'decoy' ? 'escort' : 'decoy') : route)
  resume()
}
$('other').onclick = () => replay(true)
$('replay').onclick = () => replay(false)
function command(k, when = performance.now(), pending = pressed) {
  if (!activeFrame || kit.busy) return
  if (garage?.open) {
    garage.command(k)
    return
  }
  if (!paused && game.grove?.film && !['Escape', 'KeyP', 'KeyM'].includes(k)) {
    if (k === 'KeyE' || k === 'Enter') operate()
    return
  }
  if (!paused && game.interaction) {
    if (k === 'Escape') disengage()
    else if (k === 'KeyE' || k === 'Space' || k === 'Enter') operate()
    else if (k === 'Digit1' || k === 'Numpad1') selectRoute('escort')
    else if (k === 'Digit2' || k === 'Numpad2') selectRoute('decoy')
    return
  }
  if (k === 'KeyJ' && !game.interaction) return openCast()
  if ((k === 'KeyG' || k === 'KeyH') && !game.interaction) {
    openGarage(k === 'KeyH')
    return
  }
  if (k === 'Escape' || k === 'KeyP') {
    paused ? resume() : panel()
    return
  }
  if (k === 'Tab') {
    paused ? resume() : panel('map')
    return
  }
  if (paused) return
  if (k === 'KeyE') {
    const wasWalking = game.walk
    operate()
    if (game.walk !== wasWalking || game.interaction || game.guide) stick.cancel()
  }
  if (game.walk) {
    const direction = k === 'KeyD' || k === 'ArrowRight' ? 1 : k === 'KeyA' || k === 'ArrowLeft' ? -1 : 0
    if (direction) evade = tapTurn(direction, when) || evade
    if (k === 'KeyQ') {
      const parked = game.car
      const away =
        parked && distance(game, parked) < 3.5
          ? Math.sign((game.x - parked.x) * Math.cos(game.a) + (game.z - parked.z) * Math.sin(game.a))
          : 0
      evade = Math.sign(input().turn) || away || 1
    }
  }
  if (
    [
      'KeyA',
      'KeyD',
      'ArrowLeft',
      'ArrowRight',
      'KeyW',
      'KeyS',
      'ArrowUp',
      'ArrowDown',
      'Space',
      'ShiftLeft',
      'ShiftRight',
    ].includes(k)
  )
    pending.add(k)
  if (k === 'KeyR') {
    clearInput()
    if (game.stage === 9) return game.recover()
    game.recover()
    toast(game.stage === 8 ? '광장 출발선으로 돌아왔습니다' : '도로에 복귀했습니다')
  }
  if (k === 'KeyC' && game.stage !== 9) changeView()
  if (k === 'KeyV' && !game.walk) changeView(true)
  if (k === 'KeyM') $('sound').click()
}
addEventListener('keydown', (e) => {
  if ($('photoSheet').open || castSheet?.open) return
  if (
    garage?.open &&
    (e.code === 'Tab' ||
      (e.target.matches?.('#adjust input') && e.code.startsWith('Arrow')) ||
      (e.code === 'Enter' && e.target.closest?.('#gearPage button')) ||
      (e.code === 'Enter' && e.target.closest?.('#motionRack button, #broadcast, #moodRack button')))
  )
    return
  if (kit.busy) {
    if (e.code === 'Escape') {
      e.preventDefault()
      kit.cancel()
    }
    return
  }
  if (
    (garage?.open &&
      (['Enter', 'ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(e.code) ||
        (!$('sightCue').hidden && (e.code === 'Space' || e.code === 'Home')))) ||
    e.code === 'Tab' ||
    e.code === 'Escape' ||
    (!paused && ['Space', 'ArrowUp', 'ArrowDown', 'ArrowRight', 'ArrowLeft'].includes(e.code))
  )
    e.preventDefault()
  if (!e.repeat) command(e.code, e.timeStamp)
  if (activeFrame && !paused && !game.interaction) keys.add(e.code)
})
addEventListener('keyup', (e) => keys.delete(e.code))
addEventListener('blur', clearInput)
addEventListener('resize', clearTouch)
addEventListener('pagehide', clearInput)
document.addEventListener('visibilitychange', () => {
  if (document.hidden && kit.busy) kit.cancel()
  if (document.hidden && !paused && activeFrame) panel()
})
document.querySelectorAll('[data-key]').forEach((b) => {
  b.onpointerdown = (e) => {
    if (e.button !== 0 || paused || !activeFrame) return
    e.preventDefault()
    b.setPointerCapture(e.pointerId)
    b.classList.add('held')
    pointers.set(e.pointerId, b.dataset.key)
    command(b.dataset.key, e.timeStamp, touchPressed)
  }
  b.onlostpointercapture =
    b.onpointercancel =
    b.onpointerup =
      (e) => {
        pointers.delete(e.pointerId)
        if (!Array.from(pointers.values()).includes(b.dataset.key)) b.classList.remove('held')
      }
})
canvas.onpointerdown = (e) => {
  if (drag !== null) return
  drag = e.pointerId
  dragX = e.clientX
  dragY = e.clientY
  canvas.setPointerCapture(drag)
}
canvas.onpointermove = (e) => {
  if (drag === e.pointerId) {
    // Touch browsers need not supply movementX/Y. Use captured CSS
    // coordinates so a drag can continue across the translucent HUD.
    const look = game.walk && game.stage !== 8
    orbit -= (e.clientX - dragX) * 0.006
    const pitchSpeed = look ? clamp(4.42 / innerHeight, 0.0041, 0.012) : 0.005
    tilt = clamp(tilt + (e.clientY - dragY) * pitchSpeed, look ? -2.27 : -0.24, look ? 0.92 : 0.5)
    dragX = e.clientX
    dragY = e.clientY
  }
}
canvas.onlostpointercapture =
  canvas.onpointercancel =
  canvas.onpointerup =
    (e) => {
      if (drag === e.pointerId) drag = null
    }
document.oncontextmenu = (e) => e.preventDefault()
function input() {
  const pad = stick.read()
  const current = new Set([...keys, ...pressed, ...touchPressed, ...pointers.values()])
  const held = (a, b) => +(current.has(a) || current.has(b))
  const horizontal = held('KeyD', 'ArrowRight') - held('KeyA', 'ArrowLeft')
  const vertical = held('KeyW', 'ArrowUp') - held('KeyS', 'ArrowDown')
  const analog = !vertical && !horizontal && pad
  return {
    analog: !!analog?.analog,
    face: analog?.face,
    turn: horizontal || pad?.turn || 0,
    gas: vertical || pad?.gas || 0,
    brake: current.has('Space'),
    dodge: evade,
    boost: current.has('ShiftLeft') || current.has('ShiftRight'),
  }
}
const tach = Array.from({ length: 25 }, () => $('tach').appendChild(document.createElement('i')))
const format = (d) => (d >= 1000 ? (d / 1000).toFixed(2) + ' km' : Math.round(d) + ' m')
let oldSpeed = -1,
  heading = game.a
function hud(dt) {
  const v = Math.round(game.speed),
    walk = game.walk,
    goal = game.objective
  if (game.stage === 4 && game.pin && (mapTimer <= dt || game.directions?.pin !== game.pin))
    updateTrip(game)
  episodeHUD(game, motion, touch)
  kit.current?.paceHud(game)
  if (game.stage === 9 || drawSummer) kit.current.summerHUD(game, touch, motion)
  document.body.classList.toggle('onFoot', walk)
  document.body.classList.toggle('atClock', walk && game.stage === 4 && atGrove(game.x, game.z))
  text(
    'pace',
    game.dodge
      ? '회피'
      : game.jump?.air
        ? '도약'
        : game.jump?.land
          ? '착지'
          : game.rescue?.phase === 'comfort'
            ? '인사 중'
            : v > 17
              ? '달리기'
              : v > 0
                ? '걷기'
                : '멈춤'
  )
  text('place', area(game.z))
  const r = game.stage === 6 ? game.rescue : null
  text(
    'roadName',
    game.stage === 4 && walk && plazaY(game.x, game.z) < -0.01
      ? '밀레니엄광장 B1'
      : game.stage === 8
        ? '삼성역 광장'
        : walk && atGrove(game.x, game.z)
          ? upstairs(game.x, game.z)
            ? '센터필드 계단'
            : '센터필드'
          : walk && inAtrium(game.x, game.z, 0)
            ? '유리홀 1층'
            : r?.next?.from || currentStreet(game.x, game.z)
  )
  text('count', badges.filter((_, i) => game.earned & (1 << i)).length + ' / ' + badges.length)
  text('action', game.prompt)
  text('use', game.prompt)
  text('hand', game.stage === 9 ? '정밀' : walk ? '달리기' : '제동')
  text('move', game.stage === 9 || game.stage === 8 ? '좌우 이동' : walk ? '이동' : '운전')
  text('brake', game.stage === 9 ? '정밀' : game.stage === 8 ? '도약' : walk ? '달리기' : '브레이크')
  if (v !== oldSpeed) {
    const str = String(v)
    $('speed').innerHTML = '<span class="dim">' + '0'.repeat(Math.max(0, 3 - str.length)) + '</span>' + str
    oldSpeed = v
    tach.forEach((el, i) => (el.className = i <= v / (walk ? 1 : 7.25) ? (i > 20 ? 'hot' : 'on') : ''))
  }
  text('gear', walk ? 'P' : game.s[3] < -0.05 ? 'R' : 'D')
  text(
    'model',
    walk
      ? r?.phase === 'heel'
        ? '보리와 ' + distance(game, r.dog).toFixed(1) + ' m'
        : '한이솔   /   도보'
      : game.vehicle.name + '   /   ' + game.vehicle.className
  )
  $('target').hidden = !goal || r?.phase === 'comfort'
  if (goal) {
    const trip = game.stage === 4 && game.pin && !game.guide ? game.directions : null
    const point = trip?.arrow || goal
    const dist = trip?.total || distance(game, goal)
    text('meters', format(dist))
    if (
      game.stage === 5 &&
      game.pace &&
      (dist < 39 || (!game.moving && innerHeight < 700 && innerWidth < innerHeight))
    )
      $('target').hidden = true
    target.set(point.x, 1.44 + (point.stairs ? plazaY(point.x, point.z) : 0), point.z).project(camera)
    const a = angleDelta(heading + orbit, Math.atan2(point.x - game.x, game.z - point.z))
    const behind = Math.abs(a) > 1.45
    const tx = behind ? (a > 0 ? 0.89 : 0.11) : clamp(target.x * 0.5 + 0.5, 0.1, 0.9)
    const shortRadio = game.radio && innerHeight <= 800 && innerWidth < innerHeight && innerWidth <= 550
    const floor = Math.max(r ? 0.408 : 0.35, shortRadio ? Math.min(0.5, 284 / innerHeight) : 0)
    const ty = behind ? 0.5 : clamp(0.5 - target.y * 0.5, floor, 0.61)
    $('target').classList.toggle('flip', tx > 0.55)
    $('target').style.left = tx * 100 + '%'
    $('target').style.top = ty * 100 + '%'
    $('target').querySelector('svg').style.transform = 'rotate(' + (a - Math.PI / 4) + 'rad)'
  }
  if ((mapTimer -= dt) <= 0) {
    drawMap(
      $('mini'),
      game,
      false,
      walk && game.stage === 4
        ? kit.current?.hallMap(game.x, game.z) || kit.garden.current?.groveMap(game.x, game.z)
        : null
    )
    mapTimer = 0.066
    const n = -game.a + Math.PI / 2 - 0.334
    const el = $('north')
    el.style.top = 50 - 38 * Math.cos(n) + '%'
    el.style.left = 50 + 40 * Math.sin(n) + '%'
  }
}
const road = roadView(game)
let last = performance.now(),
  acc = 0,
  t = 0
function warmDetails() {
  // Top priority after the first frame is getting out of the car and
  // continuing beyond Samseong. If either file stalls, keep the rest
  // of the scene independent of that connection.
  const crew = kit.request().catch(() => {})
  if (!west.current) west.warm()
  let waiting = true
  // A 1 Mbps connection needs about 1.4 s for the rig and district. Giving
  // the fonts, paving and portraits equal priority earlier delays boarding.
  // On faster connections load() runs as soon as the rig arrives.
  const timer = setTimeout(load, 1750)
  crew.then(load)
  function load() {
    if (!waiting) return
    waiting = false
    clearTimeout(timer)
    window.activateFonts()
    render.paving()
    showPortraits()
    if (districtData.layer) {
      window.addEventListener('online', fillDistrict)
      fillDistrict()
    }
  }
}
const followWalker = walkCamera()
function frame(now) {
  requestAnimationFrame(frame)
  const elapsed = (now - last) * 0.001,
    dt = clamp(elapsed, 0.0001, 0.12)
  last = now
  if (renderer.getContext().isContextLost()) return
  if (castSheet?.open) return castSheet.draw(dt)
  if (garage?.open) {
    garage.draw(now, dt, motion)
    return
  }
  if (paused) return
  if (!kit.current && game.stage >= 6) {
    kit.run(
      () => {},
      () => panel()
    )
    return
  }
  // All camera paths and tank obstacles are in the stored east survey.
  // The farther district can still arrive during the photo walk. A player
  // who finishes and walks outside rejoins the usual boundary check.
  if (!west.current && game.z < 1950 && !(game.summer && inAtrium(game.x, game.z, 0))) {
    kit.run(
      () => {},
      () => panel(),
      true
    )
    return
  }
  if (!kit.garden.current && game.z < 1230) {
    if (Math.abs(game.z - 508) < 68 && game.x > 45 && game.x < 200) {
      kit.run(
        () => {},
        () => panel(),
        'garden'
      )
      return
    }
    if (kit.garden.status() === 'cold') kit.garden.request().catch(() => {})
  }
  const controls = input()
  t += dt
  acc += dt
  while (acc >= stepTime) {
    if (acc < stepTime * 2) road.capture()
    game.update(controls)
    controls.dodge = evade = 0
    pressed.clear()
    touchPressed.clear()
    acc -= stepTime
  }
  kit.current?.callHUD(game)
  if (game.completed) {
    game.completed = false
    panel('end')
    return
  }
  const framePose = road.sample(acc)
  const { x, z, a } = framePose,
    car = game.walk ? game.activeCar : framePose,
    walk = game.walk
  const reframe = game.resetCamera
  if (game.resetCamera) {
    heading = a
    orbit = tilt = 0
    game.resetCamera = false
  }
  if (drag === null && Math.abs(game.s[3]) > 0.5) {
    orbit *= Math.exp(-dt * 3.55)
    tilt *= Math.exp(-dt * 3.55)
  }
  const fixedView = walk ? stick.camera : null
  if (fixedView !== null) heading = fixedView - orbit
  else heading += angleDelta(heading, a) * (1 - Math.exp(-dt * (walk ? 12 : 7)))
  player.root.position.set(car.x, 0.028, car.z)
  player.root.rotation.y = -car.a
  const rescue = game.stage === 6 ? game.rescue : null
  if (walk && cameraMode === 3) cameraMode = 0
  const inside = !walk && cameraMode === 3 && !endingShot(game.echo) && rescue?.phase !== 'reunion'
  document.body.classList.toggle('inCabin', inside)
  const viewIndex = cameraMode === 3 ? 0 : cameraMode
  player.update(
    walk ? 0 : framePose.speed,
    rescue && !rescue.manual ? rescue.visualTurn : framePose.turn,
    ((controls.brake || game.followBrake) && !walk) || game.echo?.phase === 'parking',
    dt,
    game.boostTime,
    t,
    inside,
    game.charge,
    game,
    motion
  )
  if (walk || game.echo?.phase === 'call') {
    if (!kit.current) {
      kit.run(ensureWalker, () => panel())
      return
    }
    ensureWalker()
  }
  if (walker) walker.root.visible = walk
  const waiting = walk && walker?.uniform !== 'ready'
  if (waitingForIsol.hidden === !!waiting) waitingForIsol.hidden = !waiting
  if (waiting) {
    const failed = walker.uniform === 'fallback'
    if (waitingForIsol.disabled === failed) waitingForIsol.disabled = !failed
    text('isolStatus', failed ? '한이솔 다시 불러오기' : '한이솔을 불러오는 중…')
  }
  const ground = walk ? stepHeight(x, z) : 0
  if (walk) {
    walker.root.position.set(x, ground + Math.max(rescue?.phase ? 0.048 : 0, curbY(x, z)), z)
    walker.root.rotation.y = -a
    walker.update(
      dt,
      game.s[3],
      rescue?.phase === 'comfort' ? rescue.hand : 0,
      game.helmet !== false,
      game.interaction?.kind === 'tuning'
        ? -0.97
        : game.interaction?.kind === 'choice'
          ? -0.37
          : rescue?.phase === 'comfort'
            ? 0.89
            : rescue?.phase === 'heel'
              ? 0.6
              : 0,
      game.interaction?.kind === 'choice' ? 0.68 : game.interaction?.kind === 'tuning' ? -0.22 : 0,
      0,
      0,
      {
        heading: a,
        jump: game.jump,
        dodge: game.dodge,
        reset: reframe,
        stair: stairFrame(x, z, a) || gardenFrame(x, z, a),
        voice: kit.current.lineMotion(game.radio),
      }
    )
  }
  if (game.echo?.phase === 'call') kit.current.poseLastCall(walker, game, dt)
  if (game.interaction && walk) operateRadio(walker, game, t)
  if ((walk && (game.interaction || game.stage === 9)) || game.echo?.phase === 'call') walker.gesture()
  const bus = framePose.bus || (rescue && Math.hypot(x - shelter.x, z - shelter.z) < 220 ? shelter : null)
  updateTraffic(
    framePose.s,
    framePose.chaser,
    t,
    rescue || game.bus,
    quality,
    motion,
    framePose.cross,
    game.stage === 7
  )
  if (game.stage === 7 && !drawEcho) drawEcho = kit.current.echoScene(scene)
  if (drawEcho) drawEcho(game, t, motion, framePose.truck)
  if (game.stage === 8 && !drawPaper) drawPaper = kit.current.paperScene(scene)
  if (drawPaper) drawPaper(game, t, motion)
  updateLights(x, z, game.traffic, quality)
  updateBus(bus)
  if (rescue && !drawCourtyard) drawCourtyard = kit.current.alleyDecor(scene)
  if (drawCourtyard) drawCourtyard(game, t, dt)
  updateBeacons(game, t)
  updatePeds(game, t, quality)
  updateCity(x, z, quality, game.stage, dt)
  if (!drawGarden && kit.garden.current && Math.abs(z - 507) < 600)
    drawGarden = kit.garden.current.groveScene(scene, updateCity.shrubs)
  if (drawGarden) drawGarden(x, z, quality, t, motion, game)
  if (!drawSteel && kit.current && Math.abs(z - 1834) < 505)
    drawSteel = kit.current.steelScene(updateCity.steel, buildings, renderer, scene, camera)
  if (drawSteel) drawSteel(x, z, quality, t, motion)
  drawSkyline(x, z, quality)
  const o = game.objective
  if (game.stage === 5 && game.pace && !drawPace) drawPace = kit.current.paceScene(scene, arch)
  if (drawPace) drawPace(game, player, Math.max(0, (game.time + acc - stepTime) * 60), inside)
  arch.visible = game.stage === 5
  if (arch.visible) {
    topBar.visible = !game.pace
    arch.position.set(o.x, 0, o.z)
    arch.rotation.y = 0
  }
  ring.visible =
    game.stage !== 7 &&
    (!rescue || (onWheels(rescue) && !rescue.next)) &&
    !arch.visible &&
    !!o &&
    !trace.includes(o) &&
    !lamps.includes(o) &&
    !screens.includes(o) &&
    !o?.gate &&
    distance(game, o) < 155
  if (ring.visible) {
    ring.position.set(o.x, 0.23 + (o.stairs ? plazaY(o.x, o.z) : 0), o.z)
    ring.scale.setScalar(
      (game.stage === 0 || game.stage === 3 ? 5 : o.foot ? 0.68 : 1.98) + 0.12 * Math.sin(t * 3)
    )
  }
  const portrait = camera.aspect < 1,
    az = heading + orbit
  let range = walk ? [3.46, 5.22, 1.88][viewIndex] : [7.25, 10.45, 4.7][viewIndex],
    height = walk ? [1.88, 2.97, 1.716][viewIndex] : [2.92, 4.87, 1.62][viewIndex]
  if (walk && motion && game.jump) {
    height += game.jump.height * 0.58 - 0.077 * game.jump.land
    range += 0.057 * game.jump.tuck
  }
  if (!walk) {
    const fit = player.fit
    range += Math.max(0, fit.length - 4.7) * 0.89
    height += Math.max(0, fit.height - 1.55) * 1.48
    if (fit.bike) {
      range *= 0.79
      height *= 0.9
    }
  }
  range *= portrait ? 1.22 : 1
  const sx = Math.sin(az),
    cz = Math.cos(az)
  const limit = range
  // Pan beyond the eye line without lifting the camera into a low beam.
  const lift = clamp(tilt, -0.24, 0.5)
  let eyeView = false
  if (walk) {
    const sweep = followWalker(x, z, sx, cz, range, Math.max(1.09, height + lift * range), dt, reframe)
    range = sweep.range
    eyeView =
      sweep.near && !game.interaction && rescue?.phase !== 'comfort' && game.stage !== 8 && game.stage !== 9
    if (eyeView) {
      height = 1.583 + curbY(x, z) + (game.jump?.height || 0)
      walker.root.visible = false
    }
  } else
    for (let l = 1; l < limit + 0.34; l += 0.34) {
      if (blocked(x - sx * l, z + cz * l, 0.158, 1.06 + ((height - 1.06) * l) / limit)) {
        range = Math.max(1, l - 0.33)
        break
      }
    }
  // Keep the camera up the slope when descending, and lower it on ascent.
  // On level ground across a rail the ordinary obstruction test still wins.
  const slope =
    walk && ground !== 0
      ? clamp((stepHeight(x - sx * range, z + cz * range) - ground) / range, -0.24, 0.31)
      : 0
  const pitch =
    Math.atan(slope) +
    (!walk ? Math.max(0, player.fit.height - 1.6) * 0.058 : 0) +
    (eyeView ? 0.041 : walk ? [0.192, 0.31, 0.138][viewIndex] : [0.17, 0.245, 0.098][viewIndex]) +
    tilt * 0.55
  const camDX = car.x - x,
    camDZ = car.z - z
  player.root.visible =
    !walk ||
    !(
      camDZ * cz - camDX * sx > 0 &&
      camDZ * cz - camDX * sx < range + 2 &&
      Math.abs(camDX * cz + camDZ * sx) < 1.42
    )
  camera.position.set(
    x - sx * range,
    ground +
      range * slope +
      Math.max(1.09, height + lift * range) +
      (motion ? game.hit * 0.14 * Math.sin(t * 58) : 0),
    z + cz * range
  )
  if (walk && !eyeView && cameraMode === 2) {
    const side = portrait ? 0.28 : 0.47
    const ax = camera.position.x + cz * side,
      az1 = camera.position.z + sx * side
    if (!blocked(ax, az1, 0.24, camera.position.y - ground)) {
      camera.position.x = ax
      camera.position.z = az1
    }
  }
  camera.rotation.order = 'YXZ'
  camera.rotation.set(clamp(-pitch, -1.26, 1.26), -az, 0, 'YXZ')
  if (rescue?.phase === 'trail' && walk && distance(game, rescue.dog) < 13 && drag === null) {
    const side = clamp((13 - distance(game, rescue.dog)) / 6, 0, 1)
    const dx = 1.16 * side
    if (!blocked(camera.position.x + dx, camera.position.z, 0.2)) {
      camera.position.x += dx
      camera.position.y += 0.48 * side
      camera.lookAt(x + Math.sin(az) * 3.2, 0.91, z - Math.cos(az) * 3.2)
    }
  }
  if (rescue?.phase === 'heel' && walk && drag === null) {
    const bias = clamp((10 - distance(game, rescue.dog)) / 4, 0, 1)
    const px = camera.position.x + Math.cos(az) * 1.24 * bias
    const pz = camera.position.z + Math.sin(az) * 1.24 * bias
    if (!blocked(px, pz, 0.14)) {
      camera.position.set(px, camera.position.y + 0.54 * bias, pz)
      camera.lookAt(x + Math.sin(az) * 2.8, 1.08, z - Math.cos(az) * 2.8)
    }
  }
  if (rescue?.phase === 'comfort') {
    const d = rescue.dog
    const side = blocked(x + 1.66, z + 0.52, 0.2) ? -1 : 1
    camera.position.set(x + side * (portrait ? 3.36 : 2.34), 1.02, z + 0.803)
    camera.lookAt((d.x + x) / 2, 0.714, (d.z + z) / 2)
  }
  if (rescue?.phase === 'reunion') {
    const d = rescue.dog,
      u = clamp(rescue.reunion / 4.2, 0, 1)
    camera.position.set(owner.x - 3.56 + u * 0.36, 1.35 + u * 0.26, owner.z + 4.17 - u * 2.27)
    camera.lookAt(d.x, 0.624 + u * 0.28, d.z - 0.12)
  }
  camera.fov =
    (portrait ? 76 : 59) +
    (motion ? Math.min(8, Math.abs(framePose.speed) * 3.6 * 0.046) + Math.min(5, game.boostTime * 8) : 0)
  // Restore the overlay if a sideways glance takes the physical cluster off screen.
  document.body.classList.toggle(
    'readDials',
    inside &&
      !player.fit.bike &&
      player.fit.height < 1.9 &&
      Math.abs(orbit) < (portrait ? 0.21 : 0.46) &&
      tilt > -0.19
  )
  if (game.interaction && walk) terminalShot(camera, game, t, motion)
  else if (camera.view?.enabled) camera.clearViewOffset()
  if (game.stage === 8 && drag === null && Math.abs(orbit) < 0.06)
    kit.current.paperCamera(camera, game, portrait, motion)
  if (game.grove?.film && drawGarden) drawGarden.view(camera, game.grove.film, motion)
  else if (endingShot(game.echo)) kit.current.callCamera(camera, game, motion)
  else if (inside) {
    camera.position.fromArray(player.fit.eye)
    player.cabin.localToWorld(camera.position)
    camera.rotation.set(
      (player.fit.bike ? -0.432 : player.fit.height > 1.9 ? -0.255 : portrait ? -0.201 : -0.173) -
        tilt * 0.44,
      -car.a - clamp(orbit, -1.48, 1.48),
      motion ? player.cabin.rotation.z * 0.2 : 0,
      'YXZ'
    )
    camera.fov = player.fit.bike
      ? 94
      : portrait
        ? 81
        : clamp((Math.atan(1.074 / camera.aspect) * 360) / Math.PI, 69, 80)
  }
  if (game.stage === 9 && !drawSummer)
    drawSummer = kit.current.summerScene(updateCity.steel, scene, renderer)
  if (drawSummer) drawSummer.frame(camera, game, framePose, walker, dt, motion)
  camera.updateProjectionMatrix()
  camera.updateMatrixWorld()
  if (walk || game.echo?.phase === 'call') walker.street(camera, renderer.domElement.height)
  mix.update(game, dt, walk ? walker.stride : null, controls)
  updateEnvironment(game, t, dt, motion)
  renderer.info.reset()
  const rear = (game.chaser || game.bus) && !walk && quality > 0 && innerWidth >= 740 && innerHeight > 485
  $('rear').hidden = !rear
  render(
    renderer,
    camera,
    car.x,
    car.z,
    car.a,
    quality,
    rear ? $('rear').getBoundingClientRect() : null,
    player,
    inside,
    t,
    game,
    controls.brake,
    walk
      ? drawGarden?.mirror(camera, walker.root, player.root) || drawSteel?.view(camera, walker.root)
      : null
  )
  if (game.stage === 9) drawSummer.expose(game.summer, camera)
  hud(dt)
  if (!activeFrame) {
    activeFrame = true
    boot(5, '출발 준비 완료')
    // Prefetch immediately after the player can drive. A missing character
    // file does not block driving. A foreground request can retry it.
    requestAnimationFrame(warmDetails)
    const studio = new URLSearchParams(location.search).get('studio')
    if (
      studio === 'lab' ||
      studio === 'closet' ||
      studio === 'ascent' ||
      studio === 'isol' ||
      studio === 'haesol' ||
      studio === 'unit' ||
      studio === 'eyes' ||
      studio === 'gaze' ||
      studio === 'gear' ||
      studio === 'radio' ||
      studio === 'motion'
    ) {
      openGarage(true)
      garage.previewCharacter(studio === 'haesol' ? 'isol' : studio)
    } else if (studio === 'cast' && launchParams.get('person') === 'han_isol') {
      openGarage(true)
      garage.previewCharacter('lab')
    } else if (studio === 'cast') openCast(launchParams.get('person'))
    else if (studio === 'bori' || studio === 'reunion') openCast(studio)
    else if (studio === 'helm') {
      openGarage(false, 0)
      garage.previewWheel()
    } else if (studio === 'garage') openGarage(false, game.vehicleId)
    else if (studio === 'haetae') openGarage(false, 0)
    else if (studio === 'seolho' || studio === 'pair') openGarage(false, 2, studio === 'pair')
    else if (new URLSearchParams(location.search).get('atlas') === 'heights') panel('map', true)
  }
  frameTime += elapsed
  frameCount++
  if (frameTime >= 1) {
    fps = frameCount / frameTime
    if (auto && quality > 0 && fps < 31) {
      if (++low >= 3) {
        quality--
        resize()
        low = 0
      }
    } else low = 0
    frameTime = 0
    frameCount = 0
  }
}
if (location.search.includes('qa'))
  window.nightline = {
    game,
    renderer,
    camera,
    info: () => ({
      fps,
      quality,
      paused,
      draws: renderer.info.render.calls,
      triangles: renderer.info.render.triangles,
    }),
    get perspective() {
      return cameraMode
    },
    scene,
    actors,
    perimeter: drawSkyline.status,
    loadedCars: () => vehicles.flatMap((v, i) => (v ? [i] : [])),
    get vehicle() {
      return player
    },
    controls: input,
    center,
    audio: mix.status,
    kit,
    west,
    blocked,
    buildings,
    streetSites,
    avenueProps,
    survey: () => ({ raw: mapData.buildings.length, buildings: buildings.length, west: !!mapData.west }),
    get walker() {
      return kit.current ? ensureWalker() : null
    },
    get garage() {
      return getGarage() || { open: false }
    },
  }
const launchSummer = launchParams.get('mission') === 'summer'
const launchPaper = launchParams.get('mission') === 'paper'
const launchPace = launchParams.get('mission') === 'pace'
const directEpisode = launchSummer || launchPaper || launchPace
if (!directEpisode) {
  const visit = launchParams.get('visit')
  if (visit === 'plaza') game.visitPlaza()
  else if (visit === 'glass') game.visitGlass()
  else if (visit === 'steel') game.visitSteel()
  else if (visit === 'grove') game.visitGrove()
}
if (directEpisode || game.walk || launchParams.has('studio')) {
  boot(4, '이솔과 현장 장비를 준비하는 중')
  const gardenVisit = launchParams.get('visit') === 'grove' && game.walk
  const ready = gardenVisit
    ? kit.grove.request()
    : launchPace
      ? Promise.all([kit.request(), west.request()])
      : kit.request()
  Promise.all([ready, player.ready]).then(
    () => {
      if (launchSummer) kit.current.openSummer(game)
      else if (launchPaper) game.startPaper()
      else if (launchPace) {
        kit.current.openPace(game, 'link', location.hash)
        // Two invitations for the same car may differ only in their
        // fragment. A browser won't reload the game in that case.
        window.addEventListener('hashchange', () => {
          const next = location.hash
          if (next && !kit.current.readChallenge(next)) return
          if (game.stage !== 5 || game.moving || paused || garage?.open || kit.busy) {
            location.reload()
            return
          }
          kit.current.openPace(game, 'link', next)
          clearInput()
        })
      }
      last = performance.now()
      requestAnimationFrame(frame)
    },
    () =>
      window.startupIssue(
        (gardenVisit ? '정원 지도 또는 ' : launchPace ? '역삼역 지도 또는 ' : '') +
          '장비 파일을 받지 못했습니다. 연결을 확인한 뒤 다시 열어 주세요.'
      )
  )
} else {
  boot(4, '선택한 차량을 준비하는 중')
  player.ready.then(
    () => {
      last = performance.now()
      requestAnimationFrame(frame)
    },
    () => window.startupIssue('차량 파일을 받지 못했습니다. 연결을 확인한 뒤 다시 열어 주세요.')
  )
}
