import { chooseStart, trafficAhead, protectTraffic } from './intercept.js'
import { recommendOpening } from './trafficguide.js'
import { clamp, stepTime as dt } from './sim.js'
import { center, bearing } from './world.js'
import { solid as blocked } from './clearance.js'
import { distance, angleDelta, addCharge } from './driving.js'
import { screens, lamps, finishLine } from './episode.js'
import { routeTo } from './navigation.js'

export function startBranch(g, retry = false) {
  const m = g.mission
  const checkpoint = retry && m.checkpoint
  m.opening = null
  m.mark = checkpoint?.mark || 0
  m.cleared = checkpoint?.cleared || 0
  m.ignored = checkpoint?.ignored || 0
  m.gap = 33
  m.wait = 0.8
  m.branchTime = 0
  m.escortTime = 0
  m.goodTime = 0
  m.minDistance = 1e4
  m.nearTime = 0
  m.branchWarning = false
  m.pausedAtEnd = false
  m.warning = 0
  m.maxHeat = 0
  g.charge = Math.max(g.charge, retry ? 60 : 40)
  g.heat = 0
  g.stage = 3
  if (m.route === 'escort') {
    g.bus = { x: center(g.z + 33) + 13.42, z: g.z + 33, a: bearing(g.z + 33), v: 0 }
    g.chaser = null
    g.say(
      'driver',
      retry ? '무전 잡았습니다. 다시 앞장서 주세요.' : '앞장서 주세요. 멀어지면 유도등이 꺼집니다.'
    )
  } else {
    m.route = 'decoy'
    g.chaser = {
      x: center(g.z + 35) + g.x - center(g.z),
      z: g.z + 35,
      a: bearing(g.z + 35),
      v: 7,
      path: [],
      replan: 0,
    }
    chooseStart(g, g.chaser)
    g.bus = null
    g.say(
      'control',
      retry
        ? '회수차가 다시 붙었어. 차단선 사이로 빠져나가.'
        : '놈이 네 신호를 물었어. 차단선의 빈틈을 노려!'
    )
  }
}
export function updatePursuit(g) {
  const m = g.mission
  m.branchTime += dt
  m.warning = Math.max(0, m.warning - dt)
  if (m.wait > 0) {
    m.wait -= dt
    if (g.chaser) {
      const p = g.chaser
      ;[p.x, p.z] = protectTraffic(g, p, p.x, p.z)
    }
    return
  }
  if (m.route === 'escort') escort(g)
  else decoy(g)
  m.maxHeat = Math.max(m.maxHeat, g.heat)
  if (g.heat >= 1) {
    m.restarts++
    g.effect('fail')
    g.recover(true)
    g.notify(
      (g.chaser ? '회수차에 포착' : '셔틀 신호 끊김') +
        '  ·  ' +
        (m.checkpoint ? '언주로' : '선릉역') +
        '에서 재시도'
    )
    return
  }
  if (g.walk) return
  // Keep one checkpoint on the far side of the second crossing.
  if (!m.checkpoint && g.z < 636 && g.z > 555 && Math.abs(g.x - center(g.z)) < 17) {
    m.checkpoint = { z: 629, mark: m.mark, cleared: m.cleared, ignored: m.ignored }
    g.remember()
    g.signal('checkpoint')
  }
  if (Math.abs(g.z - finishLine.z) < 13 && Math.abs(g.x - center(g.z)) < 20) {
    if (m.route === 'escort') {
      if (!m.pausedAtEnd) {
        m.pausedAtEnd = true
        g.say('haesol', '역삼역 도착. 기사님, 여기서 기다릴게요.')
      }
      g.s[3] = 0
      g.stun = 0.1
      if (g.bus.z > g.z + 18) return
    }
    g.finish()
  }
}
function mark(g, targets) {
  const m = g.mission,
    target = targets[m.mark]
  if (!target || g.walk || g.z > target.z) return
  const clear = Math.abs(g.x - target.x) <= target.r
  m.mark++
  if (clear) {
    m.cleared++
    addCharge(g, 20)
    g.heat = Math.max(0, g.heat - 0.23)
    g.signal('clear', target)
    if (g.bus) {
      if (m.mark === 2) g.say('byeol', '불이 켜질 때마다 사람들이 박수를 쳐. 언니한테 들리려나?')
      if (m.mark === 4) g.say('driver', '역삼역이 보입니다. 조금만 더 가세요.')
    } else {
      if (m.mark === 2) g.say('control', '언주로 하나 남았어. 저쪽 불빛 따라가!')
      if (m.mark === 3) g.say('byeol', '우리도 출발했어. 역삼역에서 만나!')
    }
  } else {
    m.ignored++
    if (g.bus) {
      g.heat = clamp(g.heat + 0.115, 0, 1)
      g.notify('유도등 누락  ·  셔틀 가까이에서 신호 회복')
    } else {
      g.heat = clamp(g.heat + 0.385, 0, 1)
      g.s[3] *= 0.49
      g.stun = 0.36
      g.boostTime = 0
      g.hit = 0.21
      g.notify('차단선 접촉  ·  회수차 접근')
    }
    g.signal('miss', target)
  }
}
function escort(g) {
  const m = g.mission,
    b = g.bus
  const gap = b.z - g.z
  const pos = Math.abs(g.x - center(g.z))
  // The bus has a long wheelbase and cannot follow the player into alleys.
  const limit = g.z < 74 ? 11 : Math.max(0, Math.min(27, 15 + (gap - 30) * 0.21))
  const target = gap < 12 ? 0 : Math.min(limit, Math.max(0, (gap - 10) * 1.13))
  b.v += clamp(target - b.v, -8.5 * dt, 4 * dt)
  b.z -= b.v * dt
  b.a = bearing(b.z)
  b.x = center(b.z) + 13.42
  m.gap = b.z - g.z
  m.escortTime += dt
  const weak = gap < 5 || gap > 89 || pos > 55 || g.walk
  if (!weak) m.goodTime += dt
  if (m.pausedAtEnd) g.heat = Math.max(0, g.heat - dt * 0.3)
  else g.heat = clamp(g.heat + dt * (weak ? 0.13 + clamp((gap - 105) / 850, 0, 0.18) : -0.205), 0, 1)
  if (weak && m.warning <= 0) {
    m.warning = 7
    g.say(
      'driver',
      gap > 89 ? '조금만 천천히요! 유도 신호가 약해져요.' : '앞쪽에서 이끌어 주세요. 신호가 끊깁니다.'
    )
  }
  mark(g, lamps)
}
function lineBlocked(a, b) {
  const n = Math.ceil(distance(a, b) / 3)
  for (let i = 1; i <= n; i++)
    if (blocked(a.x + ((b.x - a.x) * i) / n, a.z + ((b.z - a.z) * i) / n, 1.2)) return true
  return false
}
function decoy(g) {
  const p = g.chaser,
    m = g.mission,
    d = distance(p, g)
  // Pursuing vehicle uses direct steering on the boulevard, and a short line-of-sight
  // smoothed path when the player takes an alley. Its velocity is bounded.
  let tx = g.x,
    tz = g.z
  const bothOnRoad = Math.abs(g.x - center(g.z)) <= 16 && Math.abs(p.x - center(p.z)) < 16.3
  p.replan -= dt
  if (bothOnRoad) {
    if (Math.abs(p.z - g.z) > 22) {
      tz = p.z + Math.sign(g.z - p.z) * 22
      tx = center(tz) + clamp(g.x - center(g.z), -13.5, 13.5)
    }
    p.path.length = 0
  } else {
    if (p.replan <= 0) {
      p.path = lineBlocked(p, g) ? routeTo(p, g) : []
      p.replan = 0.53
    }
    while (p.path.length && Math.hypot(p.path[0][0] - p.x, p.path[0][1] - p.z) < 3.3) p.path.shift()
    for (let i = Math.min(6, p.path.length - 1); i >= 0; i--) {
      const [x, z] = p.path[i]
      if (!lineBlocked(p, { x, z })) {
        tx = x
        tz = z
        break
      }
    }
  }
  let cap = Infinity
  const passing = bothOnRoad && p.z > g.z && Math.cos(p.a) > 0.36 && g.x - center(g.z) > 0
  if (passing) ({ tx, tz, cap } = trafficAhead(g, p, tx, tz))
  else p.signal = 0
  const desired = Math.atan2(tx - p.x, p.z - tz)
  const yaw = angleDelta(p.a, desired)
  // A turn is an arc, never a pure sideways translation. Bound the rack
  // angle at low speed and the lateral acceleration at motorway speed.
  const wheelbase = 2.712
  const capAngle = Math.min(
    0.53,
    Math.atan(((bothOnRoad ? 16.8 : 12.7) * wheelbase) / Math.max(1, p.v * p.v))
  )
  const desiredAngle = clamp(Math.atan((6.1 * yaw * wheelbase) / Math.max(p.v, 3)), -capAngle, capAngle)
  const previous = p.steer || 0
  p.steer = clamp(previous + clamp(desiredAngle - previous, -2.35 * dt, 2.35 * dt), -capAngle, capAngle)
  const grace = Math.min(m.restarts, 3) * 1.75
  const max = bothOnRoad ? 49 - grace : 14
  const pace = clamp(Math.abs(g.s[3]) * 0.67 + 9 + (d - 9) * 0.77 - grace, 3, max)
  const aim = clamp(pace * (1 - 0.8 * clamp(Math.abs(yaw), 0, 1)), 0, Math.max(0, (d - 5.38) * 4.9))
  const speed = Math.min(aim, cap)
  p.braking = speed < p.v - 1.42
  p.v += clamp(speed - p.v, -32 * dt, 11.5 * dt)
  // Keep a diagonal approach outside the joint footprint of both cars.
  // Limiting arc length first avoids snapping the pursuer sideways.
  const delta = Math.max(0, Math.min(p.v * dt, d - 5.29))
  p.v = delta / dt
  const bend = (delta * Math.tan(p.steer)) / wheelbase
  const mid = p.a + bend * 0.5
  let x = p.x + Math.sin(mid) * delta,
    z = p.z - Math.cos(mid) * delta
  if (bothOnRoad) [x, z] = protectTraffic(g, p, x, z)
  if (!blocked(x, z, 1.13)) {
    const distance = Math.hypot(x - p.x, z - p.z)
    p.a += (distance * Math.tan(p.steer)) / wheelbase
    p.travel = (p.travel || 0) + distance
    p.x = x
    p.z = z
  } else {
    p.v = 0
    p.replan = 0
  }
  m.gap = d
  m.minDistance = Math.min(m.minDistance, d)
  if (d < 12) m.nearTime += dt
  // A little danger persists after a close shave. Stay clear to shake it off.
  const threat = d < 8 ? 0.232 : d < 15 ? 0.126 : d < 21 ? 0.028 : d > 27 ? -0.218 : -0.058
  g.heat = clamp(
    g.heat + dt * threat * (m.restarts && threat > 0 ? Math.max(0.62, 0.92 - m.restarts * 0.09) : 1),
    0,
    1
  )
  if (d < 16 && !m.branchWarning) {
    m.branchWarning = true
    if (m.warning <= 0) {
      m.warning = 9
      g.say(
        'control',
        g.charge >= 40 ? '바짝 붙었어. 지금 부스트 써!' : '빈 차로로 빠져! 추월하면 부스트가 충전돼.'
      )
    }
  }
  if (m.branchWarning && d > 29) {
    m.branchWarning = false
    m.evasions++
    g.signal('break')
  }
  mark(g, screens)
  recommendOpening(g)
}
