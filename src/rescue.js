import { solid as blocked } from './clearance.js'
import { alleys, dogHome, pawTrail } from './alley.js'
import { angleDelta, distance, resetDrive, addCharge } from './driving.js'
import { bearing, center } from './world.js'
import { clamp, stepTime as dt } from './sim.js'
const face = (a, b) => Math.atan2(b.x - a.x, a.z - b.z)
const spot = (g, p) => {
  g.place(p.z, p.x - center(p.z), p.a)
  g.s[0] = p.x
}
const routeName = (r) => (r.leg ? '219번 정류장' : '달빛 사진관')
export const waypoints = 7
export const owner = { x: center(85) + 18.99, z: 85, a: 2.99 }
export const shelter = { x: center(74) + 13.43, z: 74, a: bearing(74), v: 0 }
export const directionName = (d) => (d > 0 ? '우회전' : '좌회전')
export const onWheels = (r) => r?.phase === 'outbound' || r?.phase === 'inbound'
export function startRescue(g) {
  g.newRun()
  g.stage = 6
  g.rescue = {
    phase: 'outbound',
    leg: 0,
    u: 0,
    index: 0,
    stamp: 0,
    turning: 0,
    visualTurn: 0,
    entered: false,
    locked: false,
    precise: 0,
    safe: 0,
    misses: 0,
    stops: 0,
    braked: false,
    overrides: 0,
    hand: 0,
    hide: 0,
    calm: 0,
    startles: 0,
    spooked: false,
    prompted: false,
    called: false,
    waited: false,
    returns: 0,
    carried: false,
    usedCall: false,
    trust: 0,
    buddy: false,
    manual: false,
    holding: 0,
    lastTap: 0,
    offTime: 0,
    trail: 0,
    lastStop: null,
    goodDistance: 0,
    allDistance: 0,
    footAssist: true,
    breadcrumbs: [],
    dog: { ...dogHome, a: 0.04, v: 0, pose: 'sit' },
    next: alleys[0].required[0],
  }
  const r = g.rescue
  g.charge = 60
  spot(g, alleys[0].points[0])
  g.say('byeol', '언니, 셔틀 문이 열릴 때 보리가 뛰어나갔어. 노란 목줄 한 강아지야!', 5.6)
}
function anchor(g, u) {
  const r = g.rescue,
    p = alleys[r.leg].sample(u)
  spot(g, p)
  r.u = u
  r.holding = 0
  r.manual = false
  r.offTime = 0
  r.lastTap = 0
  r.locked = false
  r.braked = false
  r.turning = 0
  r.visualTurn = 0
  r.entered = false
  r.waited = false
  r.error = false
  r.precision = false
  r.next = alleys[r.leg].required[r.index]
}
export function resetRescue(g) {
  const r = g.rescue
  if (r.phase === 'reunion') {
    r.reunion = 5.4
    return
  }
  g.mission.recoveryCount++
  if (onWheels(r)) {
    const last = alleys[r.leg].required[r.index - 1]
    anchor(g, last ? last.exit + 1.1 : 0)
  } else {
    const found = r.phase === 'heel'
    r.leg = 0
    r.phase = found ? 'heel' : 'trail'
    r.trail = found ? -1 : 0
    r.dog.pose = 'sit'
    r.dog.v = 0
    r.footAssist = true
    r.hide = 0
    r.breadcrumbs = []
    spot(g, alleys[0].end)
    if (!found) Object.assign(r.dog, dogHome)
    else {
      leaveCar(g)
      r.dog.x = g.x - 1
      r.dog.z = g.z + 0.5
    }
  }
}
function leaveCar(g) {
  const r = g.rescue,
    a = g.a
  g.car = { x: g.x, z: g.z, a }
  g.walk = true
  let x = g.x - Math.cos(a) * 1.75,
    z = g.z - Math.sin(a) * 1.75
  if (blocked(x, z, 0.42)) {
    x = g.x + Math.cos(a) * 1.75
    z = g.z + Math.sin(a) * 1.75
  }
  g.s.set([x, z, face({ x, z }, pawTrail[0]), 0, 0])
  g.resetCamera = true
  resetDrive(g)
  g.effect('door')
}
function dogMove(d, x, z, speed) {
  const v = Math.min(speed, Math.hypot(x - d.x, z - d.z) / dt)
  const a = Math.atan2(x - d.x, d.z - z)
  d.a += clamp(angleDelta(d.a, a), -dt * 10, dt * 10)
  const nx = d.x + Math.sin(a) * v * dt,
    nz = d.z - Math.cos(a) * v * dt
  const fromX = d.x,
    fromZ = d.z
  if (!blocked(nx, nz, 0.205)) {
    d.x = nx
    d.z = nz
  } else if (!blocked(nx, d.z, 0.205)) d.x = nx
  else if (!blocked(d.x, nz, 0.205)) d.z = nz
  d.v = Math.hypot(d.x - fromX, d.z - fromZ) / dt
}
// A 36 cm avatar clears tighter turns than a 55 cm waypoint tolerance.
// Keep turns when simplifying the route and only cut a corner with visibility.
function openSight(a, b) {
  const steps = Math.ceil(distance(a, b) / 0.157)
  for (let i = 1; i < steps; i++) {
    const u = i / steps
    if (blocked(a.x + (b.x - a.x) * u, a.z + (b.z - a.z) * u, 0.21)) return false
  }
  return true
}
function rememberFootfall(line, g) {
  const previous = line.at(-1)
  if (previous && distance(previous, g) < 0.33) return
  const p = { x: g.x, z: g.z }
  if (line.length > 1) {
    const start = line.at(-2)
    if (distance(start, g) < 4.6 && openSight(start, p)) {
      line[line.length - 1] = p
      return
    }
  }
  line.push(p)
}
export function actRescue(g) {
  const r = g.rescue,
    dog = r.dog
  if (r.phase === 'reunion') {
    r.reunion = 5.4
    return
  }
  if (onWheels(r)) {
    if (g.speed < 6 && r.manual) {
      resetRescue(g)
      g.notify('안내 경로로 돌아왔습니다')
    } else g.notify(r.leg ? '정류장까지 안전하게 데려다주세요' : '달빛 사진관 앞에서 내리세요')
    return
  }
  if (!g.walk) {
    leaveCar(g)
    g.say('byeol', '여기 발자국! 골목으로 들어갔어. 뛰면 또 놀랄 거야.', 4.5)
    return
  }
  if (r.phase === 'trail' && distance(g, dog) < 2.9) {
    if (r.hide > 0) {
      g.notify('잠시 멈춰서 보리를 안심시키세요')
      return
    }
    r.phase = 'comfort'
    r.hand = 0
    g.s[3] = 0
    g.s[2] = face(g, dog)
    g.say('haesol', '보리야, 나 해솔이야. 이렇게 손부터, 기억나?', 3.5)
    g.resetCamera = true
    g.effect('open')
    return
  }
  if (r.phase === 'comfort') return
  if (r.phase === 'heel') {
    if (distance(g, g.car) < 4.8 && distance(dog, g.car) < 6.2) {
      g.s.set([g.car.x, g.car.z, g.car.a, 0, 0])
      g.car = null
      g.walk = false
      resetDrive(g)
      r.phase = 'inbound'
      r.leg = 1
      r.carried = true
      r.index = 0
      r.u = 0
      r.manual = false
      r.lastTap = 0
      r.holding = 0
      r.next = alleys[1].required[0]
      r.locked = false
      r.entered = false
      r.offTime = 0
      g.effect('door')
      g.resetCamera = true
      g.say('driver', '주인분이 정류장에서 기다려요. 가는 길에 너무 세게 밟지 말고요.', 5.5)
      g.signal('buddy')
      g.rememberRescue()
      return
    }
    dog.pose = 'stand'
    r.called = true
    r.usedCall = true
    g.say('haesol', '보리야, 이리 와. 같이 가자.', 2.5)
    g.effect('radio')
  }
  const o = rescueTarget(g)
  if (o) {
    r.footAssist = true
    g.s[2] = face(g, o)
    g.resetCamera = true
  }
}
export function rescueTarget(g) {
  const r = g.rescue
  if (r.phase === 'reunion') return null
  if (onWheels(r)) {
    const course = alleys[r.leg]
    return course.required[r.index] || course.end
  }
  if (r.phase === 'heel') {
    if (!g.car) return g
    return r.trail >= 0 ? pawTrail[r.trail] : g.car
  }
  return g.walk ? (r.trail < pawTrail.length - 1 ? pawTrail[r.trail] : r.dog) : pawTrail[0]
}
export function rescuePrompt(g) {
  const r = g.rescue
  if (r.phase === 'reunion') return '건너뛰기'
  if (onWheels(r)) return r.manual ? '길 복귀' : '안내'
  if (!g.walk) return '하차'
  if (r.phase === 'heel')
    return distance(g, g.car) < 4.8 && distance(r.dog, g.car) < 6.2 ? '같이 탑승' : '보리 부르기'
  if (r.phase === 'comfort') return '기다리기'
  return distance(g, r.dog) < 2.9 ? '손 내밀기' : '길 찾기'
}
function walkAssist(g, input) {
  const r = g.rescue,
    o = rescueTarget(g)
  if (!g.walk || r.phase === 'comfort') return { brake: true, gas: 0, turn: 0 }
  if (input.turn || input.gas < 0) r.footAssist = false
  if (input.gas > 0 && r.footAssist) {
    g.s[2] += clamp(angleDelta(g.a, face(g, o)), -dt * 4.5, dt * 4.5)
    if ((o === g.car && distance(g, g.car) < 3.33) || (o === r.dog && distance(g, r.dog) < 1.88))
      return { ...input, gas: 0 }
  }
  return input
}
function updateWalk(g) {
  const r = g.rescue,
    d = r.dog
  if (!g.walk) return
  const gap = distance(d, g)
  d.v = 0
  if (r.phase === 'trail') {
    if (r.trail < pawTrail.length - 1 && distance(g, pawTrail[r.trail]) < 1.48) {
      r.trail++
      if (r.trail === 2) g.say('haesol', '보리야? 나 여기 있어. 집에 가자.')
    }
    r.hide = Math.max(0, r.hide - dt)
    if (gap < 8.6 && g.speed > 19 && !r.spooked) {
      r.spooked = true
      r.startles++
      r.hide = 2.4
      g.notify('큰 발소리에 놀랐어요. 달리기를 놓으세요.')
    }
    if (gap > 11 || (g.speed < 4 && r.hide <= 0)) r.spooked = false
    if (r.hide > 0) {
      d.pose = 'stand'
      dogMove(d, 260.8, 342, 3.75)
    } else {
      d.pose = 'sit'
      if (gap < 12) d.a += angleDelta(d.a, face(d, g)) * dt * 5.6
    }
    if (gap < 2.4 && !r.prompted) {
      g.say('byeol', '손을 천천히 내밀어 봐. 보리가 먼저 다가올 거야.')
      r.prompted = true
    }
  } else if (r.phase === 'comfort') {
    r.hand += dt
    d.a += angleDelta(d.a, face(d, g)) * dt * 7
    d.pose = r.hand < 0.65 ? 'sit' : 'stand'
    if (r.hand > 0.7 && gap > 1.146) dogMove(d, g.x, g.z, 1.25)
    if (r.hand > 2.45) {
      r.phase = 'heel'
      r.buddy = true
      r.trail = 2
      r.footAssist = true
      r.breadcrumbs = [{ x: g.x, z: g.z }]
      g.s[2] = face(g, pawTrail[2])
      g.resetCamera = true
      g.say('byeol', '따라온다! 앞에서 천천히 걸어 줘. 멈추면 이름을 불러 봐.')
      g.reward(8)
      g.rememberRescue()
    }
  } else if (r.phase === 'heel') {
    if (r.trail >= 0 && distance(g, pawTrail[r.trail]) < 1.23) r.trail--
    const line = r.breadcrumbs
    rememberFootfall(line, g)
    if (gap > 6.85 && !r.called && !r.waited) {
      r.waited = true
      g.say('byeol', '보리가 멈췄어. 이름을 불러 줘!')
    }
    if (gap < 3) {
      r.waited = false
      r.called = false
    }
    if (gap > 1.03 && (!r.waited || r.called)) {
      d.pose = 'stand'
      while (
        line.length > 1 &&
        distance(d, line[0]) < 0.58 &&
        (distance(d, line[0]) < 0.055 || openSight(d, line[1]))
      )
        line.shift()
      const p = line[0] || g
      dogMove(d, p.x, p.z, r.called ? 6.25 : clamp(gap * 2.4, 2, 4.88))
    } else {
      d.pose = 'sit'
      d.a += angleDelta(d.a, face(d, g)) * dt * 4.3
    }
    if (r.waited && r.called && gap > 3 && distance(d, line[0] || d) > 0.7 && d.v < 0.1) r.returns++
  }
}
// Between the turns this is a steering controller, not positional interpolation.
// The same physics and collision code as the main road advances x and z.
export function rescueControls(g, input) {
  const r = g.rescue
  if (r.phase === 'reunion') return { brake: true, gas: 0, turn: 0 }
  if (!onWheels(r)) return walkAssist(g, input)
  const course = alleys[r.leg],
    turn = course.required[r.index]
  const p = course.nearest(g, r.u)
  const to = turn ? turn.enter - r.u : Infinity,
    forward = input.gas || 0,
    side = input.turn || 0
  const offset = distance(g, p)
  const tap = side !== 0 && r.lastTap !== side
  if (!side) r.holding = 0
  else r.holding += dt
  r.lastTap = side
  if (shiftedManually(g, input, r)) r.manual = true
  if (r.manual || !g.steeringAssist) {
    if (offset < 1.65 && !side && g.steeringAssist && forward >= 0 && Math.abs(angleDelta(g.a, p.a)) < 0.34)
      r.manual = false
    if (r.manual || !g.steeringAssist) return input
  }
  if (tap && turn && !r.locked && to <= 55) {
    if (side === turn.direction) {
      r.locked = true
      r.precision = to > 6 && to < 31
      g.effect('clear')
    } else {
      r.error = true
      r.misses++
      g.notify('반대쪽입니다  ·  ' + directionName(turn.direction))
      g.effect('miss')
    }
  } else if (tap && to > 55 && turn) g.notify('모퉁이 55m 안에서 방향을 눌러 주세요')
  const v = g.s[3]
  if (input.brake && turn && to < 40 && to >= -1) r.braked = true
  const end = course.length - r.u
  const finalStraight = r.leg && r.index === course.required.length
  let limit = finalStraight ? 43 : 23
  if (turn) {
    // A gently closing speed envelope leaves the driver time to correct a wrong tap.
    const speed = r.locked ? Math.max(4.25, Math.min(7.65, (turn.exit - turn.enter) * 0.53)) : 0
    if (to > 0) limit = Math.min(limit, Math.sqrt(speed ** 2 + 19 * Math.max(to - (r.locked ? 0 : 1.5), 0)))
    else limit = Math.min(limit, speed)
    if (!r.locked && to < 2.25 && v < 3 && !r.waited) {
      r.waited = true
      r.stops++
      g.notify(directionName(turn.direction) + ' 방향을 짧게 누르세요')
    }
  }
  if (end < 94) limit = Math.min(limit, Math.sqrt(Math.max(0, end) * 20) + 0.21)
  if (!finalStraight || end < 95) {
    if (v > limit) g.s[3] = limit
    g.boostTime = 0
  }
  const guide = course.sample(r.u + Math.max(0, g.s[3]) * 0.112 + 0.05)
  const cross = (p.x - g.x) * Math.cos(p.a) + (p.z - g.z) * Math.sin(p.a)
  const lean = clamp(cross * 0.49, -0.4, 0.4)
  const err = angleDelta(g.a, guide.a + lean)
  const cap = Math.min(2.68, Math.max(0, g.s[3]) * 0.52)
  const steer = clamp(err * 10.2, -cap, cap)
  g.s[2] += steer * dt
  g.s[4] = 0
  g.lane = null
  r.visualTurn = clamp(steer / 1.58, -1, 1)
  if (r.leg && input.boost && finalStraight && g.charge >= 40 && end > 112 && !r.rough) {
    r.rough = true
    g.say('byeol', '보리가 놀랐잖아! 오늘은 천천히 가도 돼.')
  }
  return {
    gas: limit < 0.5 ? 0 : forward,
    brake: input.brake || limit < 0.5,
    turn: 0,
    guided: true,
    boost: !!input.boost && finalStraight && end > 112,
  }
}
function shiftedManually(g, input, r) {
  if (!g.steeringAssist) return true
  if (!r.manual && (r.holding > 0.55 || input.gas < 0)) {
    r.overrides++
    g.notify('직접 조향 중  ·  복귀로 안내 경로에 돌아옵니다')
    return true
  }
  return false
}
export function updateRescue(g) {
  const r = g.rescue
  if (r.phase === 'reunion') {
    r.reunion += dt
    const d = r.dog
    if (distance(d, owner) > 1.05) dogMove(d, owner.x, owner.z, Math.min(4.6, r.reunion * 4.55))
    else {
      d.v = 0
      d.pose = 'sit'
      if (!r.greeted) {
        g.say('driver', '이제야 진짜 마지막 승객이 내리네요.', 4)
        r.greeted = true
      }
    }
    if (r.reunion > 5.35) {
      r.phase = 'done'
      g.stage = 4
      g.completed = true
      g.radio = null
      g.rescueSave = null
      r.rank =
        r.precise === 7 &&
        !r.startles &&
        !r.rough &&
        !r.usedCall &&
        !g.mission.collisions &&
        !g.mission.recoveryCount
          ? 'S'
          : r.precise >= 4 && !r.rough
            ? 'A'
            : r.precise >= 1
              ? 'B'
              : 'C'
      g.rescueBest = Math.min(g.rescueBest || Infinity, g.time)
      g.reward(9, true)
      if (r.precise === 7 && !g.mission.recoveryCount) g.reward(10, true)
      if (!r.startles && !r.usedCall && !r.rough && !g.mission.recoveryCount) g.reward(11, true)
      g.effect('finish')
    }
    return
  }
  if (!onWheels(r)) {
    updateWalk(g)
    return
  }
  const course = alleys[r.leg],
    turn = course.required[r.index]
  const near = course.nearest(g, r.u),
    gap = distance(g, near)
  if (gap > 6.5) {
    r.offTime += dt
    if (r.offTime > 3.4) {
      g.notify('경로를 벗어났어요  ·  복귀로 모퉁이부터 다시 시작')
      r.offTime = -6
    }
    return
  }
  r.u = near.u
  r.offTime = 0
  if (turn && r.u >= turn.enter && !r.entered) {
    r.entrySpeed = g.speed
    r.entered = true
  }
  if (turn && r.u > turn.exit + 0.55) {
    r.index++
    const careful = r.braked && r.entrySpeed < 31
    const clean =
      ((r.precision && r.locked) || careful || (r.manual && r.entrySpeed < 32)) && !r.waited && !r.error
    r.safe++
    if (clean) r.precise++
    r.error = false
    r.lastStop = r.u
    r.locked = false
    r.braked = false
    r.entered = false
    r.precision = false
    r.waited = false
    addCharge(g, clean ? 12 : 6)
    g.signal(clean ? 'perfect' : 'corner', turn)
    r.next = course.required[r.index]
    g.rememberRescue()
    if (!r.leg) {
      if (r.index === 1)
        g.say('control', '목줄에서 신호가 와. 사진관 앞 골목이야. 모퉁이 전에 방향을 짧게 눌러.')
      if (r.index === 3) g.say('byeol', '지난번에 봤을 땐 언니 손부터 킁킁거렸잖아.')
      if (r.index === 4) g.say('haesol', '노란 간판이 보여. 여기부터는 걸어갈게.')
    } else {
      if (r.index === 1) g.say('byeol', '차 안에서는 얌전하네. 창밖에 뭘 그렇게 보니?')
      if (r.index === 3) g.say('driver', '정류장에 노란 우산 보이죠? 그분이 보리 주인이에요.')
    }
  }
  if (distance(g, course.end) < 2.1 && r.index === course.required.length) {
    if (!r.leg) {
      r.u = course.length
      spot(g, course.end)
      r.phase = 'trail'
      r.trail = 0
      r.footAssist = true
      r.next = null
      r.waited = false
      g.signal('paw')
      g.say('control', '여기서 신호가 끊겨. 차에서 내려 골목을 살펴봐.')
      g.rememberRescue()
    } else {
      g.s[3] = 0
      g.boostTime = 0
      r.phase = 'reunion'
      r.reunion = 0
      r.next = null
      r.carried = false
      Object.assign(r.dog, { x: g.x + 1.7, z: g.z - 0.28, a: 0.2, pose: 'stand', v: 0 })
      g.say('byeol', '보리야, 저기 노란 우산! 기다리고 계셔.', 3.1)
      g.effect('door')
    }
  }
}
export function rescueText(g) {
  const r = g.rescue
  if (r.phase === 'reunion') return ['마지막 승객  ·  역삼역', '보리의 귀가', '노란 우산 아래로']
  if (onWheels(r)) {
    const t = alleys[r.leg].required[r.index],
      street = t?.from || alleys[r.leg].nodes.at(-2)[2]
    if (r.offTime > 1.4 || r.offTime < 0)
      return ['마지막 승객  ·  수동', '경로에서 벗어남', '복귀 버튼으로 마지막 모퉁이 이동']
    if (!t)
      return [
        '마지막 승객  ·  ' + street,
        r.leg ? '보리와 정류장으로' : '사진관 앞에 정차',
        r.leg ? '대기 중인 219번으로' : '노란 간판 앞에서 하차',
      ]
    const left = t.enter - r.u
    const title = r.locked
      ? directionName(t.direction) + ' 준비 완료'
      : left <= 55
        ? directionName(t.direction) + '  ·  ' + t.name
        : routeName(r) + '으로'
    const guide = r.manual
      ? '직접 조향'
      : r.locked
        ? '가속을 유지하세요'
        : left <= 55
          ? left > 6 && left < 31
            ? '지금 방향 버튼을 누르세요'
            : '방향 버튼을 짧게 누르세요'
          : Math.round(left) + 'm 앞 ' + directionName(t.direction)
    return ['마지막 승객  ·  ' + street, title, guide]
  }
  const chapter = '마지막 승객  ·  달빛 사진관'
  if (!g.walk) return [chapter, '보리 찾기', '차에서 내려 발자국을 따라가세요']
  if (r.phase === 'trail')
    return [
      chapter,
      r.hide > 0 ? '보리가 놀랐어요' : distance(g, r.dog) < 2.9 ? '보리에게 손 내밀기' : '발자국 따라가기',
      r.hide > 0 ? '멈춰서 잠시 기다리세요' : '달리기를 놓고 천천히 접근',
    ]
  if (r.phase === 'comfort') return [chapter, '보리와 인사하기', '다가올 때까지 잠시 기다리세요']
  return [
    chapter,
    r.waited && !r.called
      ? '보리 이름 부르기'
      : rescuePrompt(g) === '같이 탑승'
        ? '보리와 차에 탑승'
        : '보리와 차로 돌아가기',
    '보리와 거리  ·  ' + distance(g, r.dog).toFixed(1) + 'm',
  ]
}
export function saveSide(g) {
  const r = g.rescue
  if (!r || r.phase === 'done') return null
  return {
    version: 1,
    phase: r.phase,
    leg: r.leg,
    index: r.index,
    time: g.time,
    charge: g.charge,
    precise: r.precise,
    recovery: g.mission.recoveryCount,
    collisions: g.mission.collisions,
    stops: r.stops,
    startles: r.startles,
    usedCall: r.usedCall,
    rough: !!r.rough,
    misses: r.misses,
    overrides: r.overrides,
  }
}
export function loadSide(g, save) {
  if (save?.version !== 1 || !['outbound', 'trail', 'heel', 'inbound'].includes(save.phase)) return false
  if (
    (save.phase === 'inbound' ? 1 : 0) !== save.leg ||
    !Number.isInteger(save.index) ||
    save.index < 0 ||
    save.index > alleys[save.leg].required.length
  )
    return false
  if (!Number.isFinite(save.time) || save.time < 0 || save.time > 86400) return false
  startRescue(g)
  const r = g.rescue
  const num = (v) => (Number.isFinite(v) ? clamp(Math.floor(v), 0, 1e4) : 0)
  r.leg = save.leg
  r.index = save.index
  r.phase = save.phase
  r.safe = save.index + r.leg * 4
  r.carried = !!r.leg
  r.precise = Math.min(r.safe, num(save.precise))
  r.stops = num(save.stops)
  r.startles = num(save.startles)
  r.usedCall = !!save.usedCall
  r.rough = !!save.rough
  r.misses = num(save.misses)
  r.overrides = num(save.overrides)
  r.buddy = !!(save.leg || save.phase === 'heel')
  g.time = save.time
  g.charge = clamp(num(save.charge), 0, 100)
  g.mission.collisions = num(save.collisions)
  g.mission.recoveryCount = num(save.recovery)
  g.moving = true
  resetRescue(g)
  g.say(
    'byeol',
    r.leg
      ? '이제 보리를 정류장까지 데려다주자.'
      : r.phase === 'heel'
        ? '보리도 준비됐어. 이제 같이 차에 타자.'
        : '사진관 주변에서 목줄 신호를 확인해 보자.'
  )
  return true
}
