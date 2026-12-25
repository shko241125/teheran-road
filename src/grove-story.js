// Short optional memory on the public stair. The three contacts are all
// on flat landings. Order is free and a return to a plate is idempotent.
import { atGrove, top, upstairs } from './grove-plan.js'
export const stamps = [
  [73, 535, 0.012, '2', '광장 중앙'],
  [91.26, 537.32, 1.6, '1', '첫 계단참 동쪽'],
  [98.92, 532.68, 3.2, '9', '두 번째 계단참 서쪽'],
]
export const duration = 444
const atBell = (g) => g.x >= top + 0.27 && upstairs(g.x, g.z)
const near = (g, p) => Math.hypot(g.x - p[0], g.z - p[1])
export function goal(g) {
  let best = Infinity,
    next
  for (let i = 0; i < stamps.length; i++)
    if (!(g.grove?.bits & (1 << i))) {
      const d = near(g, stamps[i])
      if (d < best) {
        next = i
        best = d
      }
    }
  return next
}
export function words(g) {
  const state = g.grove
  if (state?.film) return ['219   ·   별의 녹음', '두 시 십구 분', '건너뛰기를 눌러 산책으로']
  if (state?.done)
    return ['테헤란로 231   ·   역삼역', '물시계 정원', '차량 안내를 누르면 돌아갈 길이 보입니다']
  if (state?.bits === 7)
    return [
      '2 1 9   ·   물시계 정원',
      atBell(g) ? '바늘을 돌려 보세요' : '테라스로 올라가세요',
      atBell(g) ? '바늘 돌리기를 누르세요' : '계단 위에 신호가 들어왔습니다',
    ]
  const i = goal(g)
  const [x, z, , number, where] = stamps[i]
  const d = Math.hypot(x - g.x, z - g.z),
    angle = Math.atan2(x - g.x, g.z - z) - g.a
  const bearing = Math.atan2(Math.sin(angle), Math.cos(angle))
  const hint =
    d < 1.32
      ? '발밑'
      : Math.abs(bearing) > 1.84
        ? '뒤로 돌아'
        : Math.abs(bearing) < 0.131
          ? '정면'
          : bearing > 0
            ? '오른쪽'
            : '왼쪽'
  const lit = stamps.map((s, i) => (state?.bits & (1 << i) ? s[3] : '·')).join(' ')
  return [
    '역삼역   ·   물시계 정원   ' + lit,
    where + '  ·  ' + number,
    hint + ' ' + Math.round(d) + 'm  ·  금빛 원 세 곳을 밟으세요',
  ]
}
export function prompt(g) {
  if (g.grove?.film) return '건너뛰기'
  if (g.grove?.bits === 7 && !g.grove.done && !g.guide && !g.pin && atBell(g)) return '바늘 돌리기'
}
function back(g) {
  const state = g.grove
  state.film = 0
  g.resetCamera = true
  g.radio = null
  g.notify(state.unlocked ? '배지 획득  ·  두 시 십구 분' : '두 시 십구 분  ·  산책을 이어 가세요')
}
export function startClock(g) {
  if (g.grove.film) {
    back(g)
    return
  }
  const state = g.grove
  state.unlocked = !(g.earned & (1 << 23))
  state.done = true
  state.film = 1
  g.s[3] = 0
  g.s[2] = Math.atan2(75.1 - g.x, g.z - 544.4)
  g.resetCamera = true
  g.reward(23, true)
  g.effect('clear')
  g.say('byeol', '언니는 맨날 그 시계를 오 분씩 앞당겼지.', 3.85)
}
export function advanceFilm(g) {
  const t = ++g.grove.film
  if (t === 218) g.say('haesol', '그래야 너랑 정류장에 오 분 더 있잖아.', 4.04)
  if (t > duration) back(g)
}
export function stepClock(g) {
  if (!atGrove(g.x, g.z) || g.pin || g.guide || g.grove?.done || g.jump?.air) return
  const state = (g.grove ??= { bits: 0, done: false, film: 0, last: -1, pulse: 0 })
  if (state.pulse > 0) state.pulse--
  if (state.bits === 7) return
  for (const [i, p] of stamps.entries()) {
    if (state.bits & (1 << i) || near(g, p) > 1.19) continue
    state.bits |= 1 << i
    state.last = i
    state.pulse = 61
    g.effect('pickup')
    g.notify(
      state.bits === 7
        ? '2 · 1 · 9     테라스에서 시계를 맞춰 보세요'
        : p[3] + '번 발판   ·   불이 들어왔습니다'
    )
  }
}
