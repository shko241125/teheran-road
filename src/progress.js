import { clamp } from './sim.js'
import { startBranch } from './pursuit.js'
import { stationBay, trace, routeNames, lamps, screens } from './episode.js'
const bounded = (n, limit = 10000) => (Number.isFinite(n) ? clamp(n, 0, limit) : 0)
const count = (n, limit) => Math.floor(bounded(n, limit))
const totals = [
  'collisions',
  'cleanPasses',
  'boosts',
  'misses',
  'restarts',
  'recoveryCount',
  'evasions',
  'resumes',
]
const validRoute = (r) => r === 'decoy' || r === 'escort'
export function checkpoint(g) {
  const m = g.mission
  if (g.replayOnly || g.stage > 3 || (!g.stage && !m.next)) return null
  const state = {
    version: 1,
    stage: g.stage,
    route: m.route,
    time: g.time,
    charge: g.charge,
    next: m.next,
    scans: m.scans,
    locks: m.locks,
    parkBonus: m.parkBonus,
    counters: totals.map((k) => m[k] || 0),
    atJunction: !!m.checkpoint,
    cleared: m.checkpoint?.cleared || 0,
  }
  return state
}
export function readCheckpoint(raw) {
  if (
    !raw ||
    raw.version !== 1 ||
    ![0, 1, 2, 3].includes(raw.stage) ||
    !Number.isFinite(raw.time) ||
    raw.time <= 0
  )
    return null
  const stage = raw.stage,
    route = stage < 2 ? null : raw.route
  if (stage >= 2 && !validRoute(route)) return null
  const next = stage === 0 ? count(raw.next, 5) : 5
  if (!next) return null
  const scans = count(raw.scans, next),
    required = scans >= 4 ? 2 : scans >= 2 ? 3 : 4
  const locks = stage > 1 ? required : stage === 0 ? 0 : count(raw.locks, required)
  const atJunction = stage === 3 && raw.atJunction === true
  const cleared = atJunction ? count(raw.cleared, 2) : 0
  const counters = totals.map((_, i) => count(raw.counters?.[i]))
  return {
    version: 1,
    stage,
    route,
    time: bounded(raw.time, 86400),
    charge: bounded(raw.charge, 100),
    next,
    scans,
    locks,
    required,
    parkBonus: !!raw.parkBonus,
    counters,
    atJunction,
    cleared,
  }
}
export function whereSaved(data) {
  if (!data) return ''
  return data.stage === 0
    ? '삼성역  ·  신호 ' + data.next + '/5'
    : data.stage === 1
      ? '선릉역  ·  중계기'
      : (data.atJunction ? '언주로' : '선릉역') + '  ·  ' + routeNames[data.route]
}
export function restore(g, data) {
  const save = readCheckpoint(data)
  if (!save) return false
  g.newRun()
  const m = g.mission
  for (const k of ['route', 'next', 'scans', 'locks', 'required', 'parkBonus']) m[k] = save[k]
  totals.forEach((k, i) => (m[k] = save.counters[i]))
  m.resumes++
  const { stage, atJunction, cleared } = save
  g.time = save.time
  g.charge = save.charge
  g.stage = stage
  g.moving = true
  if (atJunction) m.checkpoint = { z: 629, mark: 2, cleared, ignored: 2 - cleared }
  if (stage === 0) {
    const prev = trace[m.next - 1]
    // A saved ring is not a shortcut. Start parked at the gate already crossed.
    g.place(prev.z - 0.75, prev.lane)
    g.say(
      'control',
      m.next < 5 ? '앞에 파란 신호가 남아 있어. 계속 따라가.' : '이제 선릉역 9번 출구에 차를 세워.'
    )
  } else {
    g.place(atJunction ? 629 : stationBay.z, atJunction ? 9.6 : 13.52)
    if (stage === 3) startBranch(g, atJunction)
    else if (stage === 2) g.action()
    else g.say('control', '9번 출구 앞이야. 중계기 주파수를 맞춰 줘.')
  }
  g.resumeData = save
  return true
}
// Letter grades reward signal preservation and safe driving. Timed leaderboard
// records are separate from this metric, so a careful escort is a valid strategy.
export function rate(g) {
  const m = g.mission,
    escort = m.route === 'escort',
    replay = g.replayOnly
  const available = (escort ? lamps : screens).length
  const missed = available - m.cleared
  const penalties = {
    signals: replay ? 0 : (5 - m.scans) * 4,
    course: Math.round((missed * (replay ? 60 : 42)) / available),
    impacts: Math.min(24, m.collisions * 4),
    assists: Math.min(27, m.restarts * 9 + m.recoveryCount * 6 + (m.resumes || 0) * 2),
    tuning: replay ? 0 : Math.min(m.misses * 2, 6),
  }
  const total = Math.max(0, 100 - Object.values(penalties).reduce((s, k) => s + k, 0))
  const rank = total >= 96 ? 'S' : total >= 84 ? 'A' : total >= 65 ? 'B' : 'C'
  const hints = {
    signals: '파란 고리를 전부 모으면 조율이 두 번으로 줄어요.',
    course: escort
      ? '초록 유도등을 놓치지 않게 미리 차로를 바꿔요.'
      : '빨간 차단선에서 연두색으로 열린 두 차로를 노려요.',
    impacts: '앞차와 간격이 좁아지기 전에 한 차로 옮겨 보세요.',
    assists: escort
      ? '셔틀보다 10~85m 앞설 때 신호가 안정적이에요.'
      : '회수차와 거리가 16m 안쪽이면 부스트로 빠져나가세요.',
    tuning: '바늘이 돌아올 때까지 기다려도 조율 기회는 그대로예요.',
  }
  const priority = Object.keys(penalties).sort((a, b) => penalties[b] - penalties[a])[0]
  const hint = total === 100 ? '흠잡을 데 없는 운전이었어요.' : hints[priority]
  return { rank, total, penalties, hint }
}
