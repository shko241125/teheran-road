// The chase back to Samseong. The vehicle in front has its own speed and path.
// The player earns packets by sitting in its radio shadow, then overtaking
// along the illuminated side. Everything here advances at the fixed physics step.
import { clamp, stepTime as dt } from './sim.js'
import { center, bearing, angleDelta } from './world.js'
import { addCharge, impact, laneAt } from './driving.js'
export const carrierLane = 9.6
export const links = [
  {
    start: 74,
    open: 208,
    deadline: 786,
    speed: 19,
    side: -1,
    line: ['control', '219번이 두 대로 떠. 삼성역으로 가는 보라색 차, 보여?'],
  },
  {
    start: 667,
    open: 829,
    deadline: 1420,
    speed: 23.5,
    side: 1,
    line: ['byeol', '언니, 저 목소리 기수 아저씨야. 같은 말을 계속 반복해.'],
  },
  {
    start: 1297,
    open: 1448,
    deadline: 2062,
    speed: 27,
    side: -1,
    line: ['driver', '회수된 예비 전지에 제 막차 호출이 남았군요. 그게 계속 전기를 끌어가고 있어요.'],
  },
]
export const forkZ = 2226,
  bonusZ = 2441,
  endZ = 2486
export const destination = {
  station: { name: '승강기', lane: 5.76, side: -1 },
  shuttle: { name: '막차', lane: 13.44, side: 1 },
}
export const otherWay = (k) => (k === 'station' ? 'shuttle' : 'station')
const site = (z, lane) => ({ x: center(z) - lane, z, lane: -lane })
export const forkChoice = (g) => (center(g.z) - g.x < carrierLane ? 'station' : 'shuttle')
export const inChase = (e) => e && e.index < 3
export const endingShot = (e) => e?.phase === 'parking' || e?.phase === 'call'
export const parkingZ = 2590,
  parkingLane = -13.47
export const callSite = { x: center(parkingZ) - 17.98, z: parkingZ - 1.49 }
export const gapTo = (g) => g.echo.truck.z - g.z
export const receiverLane = (e) => -e.truck.lane
const initial = () => ({
  version: 1,
  index: 0,
  perfect: 0,
  retries: 0,
  faults: 0,
  collisions: 0,
  elapsed: 0,
})
export function readEcho(data) {
  if (
    !data ||
    data.version !== 1 ||
    !Number.isInteger(data.index) ||
    data.index < 1 ||
    data.index > 3 ||
    !Number.isFinite(data.elapsed) ||
    data.elapsed <= 0 ||
    data.elapsed > 86400
  )
    return null
  const out = initial()
  for (const k of ['index', 'perfect', 'faults', 'retries', 'collisions']) {
    if (!Number.isInteger(data[k]) || data[k] < 0 || data[k] > 99999) return null
    out[k] = data[k]
  }
  if (data.perfect > out.index) return null
  out.z = clamp(
    Number.isFinite(data.z) ? data.z : links[data.index - 1].open,
    links[data.index - 1].open,
    links[data.index - 1].deadline
  )
  out.elapsed = data.elapsed
  return out
}
function save(g) {
  const { index, perfect, retries, faults } = g.echo
  if (index > 0)
    g.echoSave = {
      version: 1,
      index,
      perfect,
      retries,
      faults,
      z: g.echo.z,
      elapsed: g.time,
      collisions: g.mission.collisions,
    }
  g.save(g)
}
function deploy(g, now = false) {
  const e = g.echo
  const leg = links[e.index]
  const z = e.z ?? leg?.start ?? 1942
  g.place(z, leg ? -5.76 : -9.6, Math.PI + bearing(z))
  const at = z + 83
  Object.assign(e, {
    phase: leg ? 'seek' : 'route',
    truck: { ...site(at, carrierLane), v: 12, a: Math.PI + bearing(at) },
    hold: 0,
    readTime: 0,
    passed: 0,
    buffer: 0,
    age: 0,
    off: 0,
    flash: 0,
    primary: null,
    both: false,
    wrong: 0,
    message: '',
    cruise: false,
    contact: 0,
    warned: false,
    openTime: 0,
    origin: z,
    lean: null,
    tracking: 0,
    cached: 0,
  })
  g.charge = leg ? 26 : 80
  g.moving = false
  planWeave(e)
  if (now) g.say(...(leg?.line || ['control', '왼쪽 승강기, 오른쪽 막차. 먼저 켤 쪽으로 달려.']))
}
export function startEcho(g, data = null) {
  const state = readEcho(data)
  g.newRun()
  g.stage = 7
  g.echo = { ...(state || initial()), continued: !!state }
  g.time = g.echo.elapsed
  g.mission.collisions = g.echo.collisions
  deploy(g)
}
function note(e, message, duration = 1.85) {
  e.message = message
  e.flash = duration
}
export function restartEcho(g, reason = '저장한 신호부터 다시 출발합니다') {
  const e = g.echo
  e.retries++
  e.attempted = true
  deploy(g, true)
  note(e, reason, 2.5)
  save(g)
}
export function echoDestination(g) {
  const e = g.echo
  if (endingShot(e) || e.phase === 'done') return null
  if (e.phase === 'home') return site(endZ, destination[e.both ? otherWay(e.primary) : e.primary].lane)
  if (e.phase === 'bonus') return site(bonusZ, destination[otherWay(e.primary)].lane)
  if (e.phase === 'route') return site(forkZ, destination[forkChoice(g)].lane)
  if (e.phase === 'return') return site(g.z + 47, e.returnLane)
  if (e.phase === 'pass') return site(e.truck.z + 11, carrierLane + 3.84 * links[e.index].side)
  return site(e.truck.z - 21, receiverLane(e))
}
export function echoPrompt(g) {
  const e = g.echo
  if (endingShot(e)) return '건너뛰기'
  if (e.phase === 'ready') return '접속'
  if (e.phase === 'pass') return '추월 중'
  if (e.phase === 'return') return '재탐색'
  if (e.phase === 'seek') return '수신 중'
  return '전력 전송'
}
export function echoAction(g) {
  const e = g.echo
  if (endingShot(e)) return finishEcho(g)
  if (e.phase === 'seek' && e.hold > 0.66) {
    e.buffer = 0.55
    return
  }
  if (e.phase !== 'ready') {
    if (e.phase === 'seek') note(e, '발신차 뒤 12~51m에서 신호 수신', 1.5)
    return
  }
  e.phase = 'pass'
  e.turnTime = Infinity
  e.readTime = 0
  e.passed = 0
  e.buffer = 0
  e.wrong = 0
  g.effect('pickup')
}
function score(g) {
  const e = g.echo
  const total = clamp(
    68 +
      e.perfect * 7 +
      (e.both ? 11 : 0) -
      Math.min(18, e.faults * 3 + e.retries * 6) -
      Math.min(12, g.mission.collisions * 3),
    20,
    100
  )
  return { total, rank: total >= 96 ? 'S' : total >= 84 ? 'A' : total >= 72 ? 'B' : 'C' }
}
function finishEcho(g) {
  const e = g.echo
  e.phase = 'done'
  g.place(parkingZ, parkingLane, Math.PI + bearing(parkingZ))
  e.rating = score(g)
  g.stage = 4
  g.s[3] = 0
  g.boostTime = 0
  g.radio = null
  g.heat = 0
  g.echoSave = null
  g.reward(12, true)
  g.reward(e.primary === 'station' ? 13 : 14, true)
  if (e.both) g.reward(15, true)
  if (e.perfect === 3 && !e.retries && !g.mission.collisions && !e.faults) g.reward(16, true)
  if (!e.continued && !e.retries) g.echoBest = Math.min(g.time, g.echoBest || Infinity)
  g.echoScore = Math.max(g.echoScore || 0, e.rating.total)
  g.completed = true
  g.save(g)
  g.effect('finish')
}
function completeLink(g) {
  const e = g.echo
  const quick = e.readTime <= 4.65 && !e.attempted && e.openTime < 2.6 && e.turnTime < 1.02
  e.z = Math.floor((g.z - 9) / 5) * 5
  e.index++
  if (quick) e.perfect++
  e.attempted = false
  e.phase = e.index === 3 ? 'route' : 'return'
  e.returnLane = carrierLane + 3.84 * links[e.index - 1].side
  e.age = 0
  e.tracking = e.cached = 0
  e.hold = e.readTime = e.openTime = 0
  g.effect('pickup')
  addCharge(g, e.index === 3 ? 65 : 21)
  note(e, (quick ? '정밀 복사' : '기록 복구') + '  ·  ' + e.index + ' / 3')
  if (e.index === 3) g.say('haesol', '반복 호출을 끊었어. 남은 전기로 승강기나 막차를 살릴 수 있어.', 5)
  else g.say(...links[e.index].line, 6)
  save(g)
}
function failLink(g, reason) {
  const e = g.echo
  e.faults++
  e.attempted = true
  e.phase = 'return'
  e.returnLane = center(g.z) - g.x < carrierLane ? 5.76 : 13.44
  e.age = 0
  e.hold = e.readTime = e.openTime = 0
  e.buffer = 0
  note(e, reason, 2.3)
  g.effect('miss')
}
function deliver(g, e) {
  const lane = center(g.z) - g.x
  if (e.phase === 'route') {
    if (g.z >= forkZ) {
      e.primary = forkChoice(g)
      e.phase = e.perfect >= 2 ? 'bonus' : 'home'
      g.effect('pickup')
      note(e, destination[e.primary].name + ' 전력 연결')
      if (e.phase === 'bonus') g.say('control', '전기가 더 남았어! 반대쪽에도 불을 켤 수 있어.', 4.45)
      else g.say('control', '먼저 연결한 쪽부터 들어왔어. 나머지는 복구반에 맡겨.', 4.3)
    }
  } else if (e.phase === 'bonus' && g.z >= bonusZ) {
    e.both = Math.abs(lane - destination[otherWay(e.primary)].lane) <= 2.33
    e.phase = 'home'
    if (e.both) {
      note(e, '두 회선 모두 복구')
      g.effect('pickup')
    }
  } else if (e.phase === 'home' && g.z >= endZ) {
    const v = clamp(g.s[3], 21, 61)
    e.phase = 'parking'
    e.arrival = {
      z0: g.z,
      speed: v,
      lane: g.x - center(g.z),
      elapsed: 0,
      duration: (2 * (parkingZ - g.z)) / v,
    }
    g.radio = null
    g.boostTime = 0
    g.heat = 0
    g.hit = 0
  }
}
// The clock stops at the gantry. This is a short, skippable in-world coda.
// Integrate normal traffic behind it. The camera, audio and subtitles all read
// the same fixed-step timeline, even at 30Hz.
export function rollCredits(g) {
  const e = g.echo,
    c = e.arrival
  c.elapsed += dt
  g.sim.run(0, 0, true, false, g.x - center(g.z))
  if (e.phase === 'parking') {
    const p = clamp(c.elapsed / c.duration, 0, 1)
    const u = 1 - (1 - p) * (1 - p)
    const z = c.z0 + (parkingZ - c.z0) * u
    const a = ease(u)
    const lateral = c.lane + (parkingLane - c.lane) * a
    const slope = ((parkingLane - c.lane) * 6 * u * (1 - u)) / (parkingZ - c.z0)
    g.s.set([center(z) + lateral, z, Math.PI + bearing(z) - Math.atan(slope), c.speed * (1 - p), 0])
    if (p >= 1) {
      e.phase = 'call'
      c.elapsed = 0
      g.effect('door')
    }
  } else if (c.elapsed > 6.98) finishEcho(g)
  else if (c.elapsed > 3.39 && !c.replied) {
    c.replied = true
    g.effect('radio')
  }
}
// Only the marked service lanes have been cleared of parallel traffic.
// Keep a real gap and prevent a steering change from cutting through the van.
function planWeave(e) {
  const leg = links[e.index]
  e.lean = null
  if (!leg || !e.index) return
  const a = Math.max(e.truck.z + 26, leg.open - 286),
    b = leg.open - 17
  if (b - a > 131) e.lean = { a, b, sign: e.index === 1 ? 1 : -1 }
}
function ease(q) {
  q = clamp(q, 0, 1)
  return q * q * (3 - 2 * q)
}
export function track(e, z = e.truck.z) {
  const l = e.lean
  if (!l || z <= l.a || z >= l.b) return carrierLane
  const len = Math.min((l.b - l.a) * 0.355, 62)
  return carrierLane + l.sign * 3.84 * ease(Math.min(z - l.a, l.b - z) / len)
}
function moveCarrier(g, e, leg, dt) {
  const t = e.truck,
    dist = t.z - g.z
  let left = center(g.z) - g.x - receiverLane(e)
  const closing = e.phase === 'return'
  let target = closing ? Math.max(leg.speed + 8, g.s[3] + 15) : leg.speed
  if (!closing && dist > 91) target = Math.max(4, leg.speed - (dist - 91) * 0.34)
  if (closing && dist > 20) target = Math.max(leg.speed, g.s[3] + (37 - dist) * 0.56)
  if (closing && dist < 0 && Math.abs(left) < 2.36)
    target = Math.min(target, Math.max(0, g.s[3] - (dist + 10) * 1.6))
  t.v += clamp(target - t.v, -17 * dt, (closing ? 13 : 6) * dt)
  const oldX = t.x,
    oldZ = t.z,
    oldA = t.a
  t.z += t.v * dt
  t.lane = -track(e)
  t.x = center(t.z) + t.lane
  const tangent = (center(t.z + 0.2) - track(e, t.z + 0.2) - center(t.z - 0.2) + track(e, t.z - 0.2)) / 0.4
  t.a = Math.PI - Math.atan(tangent)
  const travel = Math.hypot(t.z - oldZ, t.x - oldX)
  t.travel = (t.travel || 0) + travel
  t.steer = travel > 0.012 ? clamp(Math.atan((3.469 * angleDelta(oldA, t.a)) / travel), -0.48, 0.48) : 0
  left = center(g.z) - g.x + t.lane
  const delta = t.z - g.z
  const abs = Math.abs(left)
  if (abs < 2.16 && Math.abs(delta) < 5.36) {
    if (abs > 1.63 || Math.abs(delta) < 4.88) {
      const side = Math.sign(left) || 1
      g.s[0] = center(g.z) + t.lane - side * 2.18
      g.lane = laneAt(t.lane - side * 3.84)
      if (!e.contact) impact(g, 4.1)
    } else if (delta < 0) {
      t.z = g.z - 5.39
      t.v = Math.min(t.v, Math.max(0, g.s[3] - 0.6))
      t.x = center(t.z) + t.lane
    } else {
      g.s[1] = t.z - 5.39
      const speed = g.s[3]
      g.s[3] = Math.min(g.s[3], t.v - 0.5)
      if (!e.contact) impact(g, speed - t.v)
    }
    e.contact = 0.45
  }
  e.contact = Math.max(0, (e.contact || 0) - dt)
}
export function echoControls(g, c) {
  const e = g.echo
  e.cruise = false
  if (!inChase(e)) return c
  const t = e.truck,
    d = t.z - g.z
  const dx = Math.abs(center(g.z) - g.x - carrierLane)
  if (!g.steeringAssist || c.brake || c.gas < 0 || Math.abs(angleDelta(g.a, Math.PI + bearing(g.z))) > 0.42)
    return c
  const matching = e.phase === 'ready' || e.phase === 'seek'
  const behind = d > 0 && d < 83
  const limit =
    matching && behind
      ? t.v + (d - 28) * 0.51
      : e.phase === 'pass' && dx < 2.12
        ? t.v + Math.max(0, (d - 11) * 0.66)
        : e.phase === 'return'
          ? links[e.index].speed + 4
          : Infinity
  if (g.s[3] > limit && g.s[3] > 1) {
    g.s[3] = Math.max(1, limit, g.s[3] - 24 * dt)
    e.cruise = true
    g.boostTime = 0
    return { ...c, gas: 0, boost: false }
  }
  return c
}
export function updateEcho(g) {
  const e = g.echo
  if (!g.moving) return
  e.flash = Math.max(0, e.flash - dt)
  e.age += dt
  if (e.age <= dt && e.index === 0 && !e.retries) g.say(...links[0].line, 6)
  if (e.age <= dt && e.continued && e.index > 0 && !e.began)
    g.say(
      ...(links[e.index]?.line || ['control', '삼성역 쪽에 전력을 보내. 왼쪽은 승강기, 오른쪽은 막차야.'])
    )
  e.began = true
  if (Math.abs(center(g.z) - g.x) > 18 || g.z < e.origin - 138) e.off += dt
  else e.off = 0
  if (e.off > 5.5) return restartEcho(g, '발신 구역 이탈  ·  저장 지점에서 출발')
  if (!inChase(e)) {
    if (e.age > 5.15 && e.phase === 'route' && !e.warned) {
      e.warned = true
      g.say(
        'control',
        e.perfect >= 2
          ? '정밀 복사 덕에 두 곳 다 가능해. 하나를 켜고 반대 차로로 넘어가.'
          : '왼쪽은 승강기, 오른쪽은 막차. 먼저 살릴 쪽으로 들어가.',
        5.85
      )
    }
    deliver(g, e)
    return
  }
  const leg = links[e.index]
  moveCarrier(g, e, leg, dt)
  const d = gapTo(g),
    x = center(g.z) - g.x - carrierLane
  if (g.z > leg.deadline || e.truck.z > leg.deadline + 68 || d > 189)
    return restartEcho(g, '신호 이탈  ·  이번 기록부터 다시')
  const aligned =
    Math.abs(x + carrierLane - receiverLane(e)) < 1.86 &&
    d >= 12 &&
    d <= 51 &&
    g.s[3] > 6 &&
    Math.abs(angleDelta(g.a, Math.PI + bearing(g.z))) < 0.38
  if (e.phase === 'return') {
    if (d > 29) {
      e.phase = 'seek'
      e.age = 0
      planWeave(e)
    }
    return
  }
  if (e.phase === 'pass') {
    e.readTime += dt
    if (x * leg.side > 1.04 && e.turnTime === Infinity) e.turnTime = e.readTime
    if (x * leg.side > 2.1 && x * leg.side < 5.65 && Math.abs(d) < 7) e.passed += dt
    if (d < -6.3) {
      if (e.passed > 0.21 && x * leg.side > 1.86) return completeLink(g)
      return failLink(g, '반대쪽을 지났어요  ·  다시 수신')
    }
    if (e.readTime > 7.5 || d > 85) return failLink(g, '시간 초과  ·  다시 수신')
    return
  }
  if (d < 1) return failLink(g, '신호를 받기 전에 앞질렀어요')
  e.buffer = Math.max(0, e.buffer - dt)
  if (g.z < leg.open) {
    if (e.lean && Math.abs(carrierLane - receiverLane(e)) > 3.2 && aligned) {
      e.tracking += dt
      if (e.tracking >= 1.325 && !e.cached) {
        e.cached = 0.86
        addCharge(g, 14)
        g.effect('pickup')
        note(e, '밀착 수신  ·  다음 접속 단축')
      }
    }
    return
  }
  if (e.cached > 0) {
    e.hold = e.cached
    e.cached = 0
  }
  if (aligned) e.hold = Math.min(1, e.hold + dt / (1.05 + 0.19 * e.index))
  else e.hold = Math.max(0, e.hold - dt * 0.78)
  if (e.hold === 1) {
    e.openTime += dt
    if (e.phase !== 'ready') {
      g.effect('checkpoint')
      e.phase = 'ready'
    }
    if (e.buffer > 0) echoAction(g)
  } else if (e.hold < 0.63) e.phase = 'seek'
}
