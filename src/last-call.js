import * as T from 'three'
import { clamp } from './sim.js'
import { callSite, endingShot } from './echo.js'
import { reach } from './field.js'
import { curbY } from './footpaths.js'
const $ = (id) => document.getElementById(id)
const smooth = (x, a, b) => {
  const t = clamp((x - a) / (b - a), 0, 1)
  return t * t * (3 - 2 * t)
}
const target = new T.Vector3(),
  pole = new T.Vector3()
const y = Math.max(0.048, curbY(callSite.x, callSite.z))
const exchange = {
  dual: [
    ['윤별', '언니, 전광판에 버스가 한 대만 떠. 저거 진짜지?'],
    ['윤해솔', '응, 우리 차야. 이번엔 나도 같이 타고 갈게.'],
  ],
  station: [
    ['박기수', '승강기 문이 열렸어요. 마지막 분까지 제가 기다릴게요.'],
    ['윤해솔', '고마워요, 기사님. 저도 막차가 올 때까지 여기 있을게요.'],
  ],
  shuttle: [
    ['윤별', '우리 막차 왔어! 이제 승강기만 남았지?'],
    ['윤해솔', '응. 조금만 더 기다려. 내가 그쪽으로 갈게.'],
  ],
}
export function callHUD(g) {
  const e = g.echo,
    show = g.stage === 7 && endingShot(e)
  document.body.classList.toggle('last-call', show)
  $('callStrip').hidden = !show
  if (!show) return
  const row =
    e.phase === 'parking'
      ? [
          '삼성역 1번 출구',
          e.both ? '두 회선 모두 복구' : e.primary === 'station' ? '승강기 전력 복구' : '막차 전력 복구',
        ]
      : exchange[e.both ? 'dual' : e.primary][e.arrival.replied ? 1 : 0]
  for (const [i, name] of ['callWho', 'callWords'].entries()) {
    if ($(name).textContent !== row[i]) $(name).textContent = row[i]
  }
}
export function poseLastCall(walker, g, dt) {
  const e = g.echo,
    t = e.arrival.elapsed
  const ease = smooth(t, 2.87, 4.55),
    answer = smooth(t, 3.16, 3.81),
    end = smooth(t, 5.2, 6.76)
  const smile = e.both ? 0.98 : e.primary === 'shuttle' ? 0.42 : 0.6
  const active = smooth(t, 0.1, 0.85) * (1 - end)
  const gaze = 0.65 - 0.98 * ease + 0.54 * end
  walker.root.visible = true
  walker.root.position.set(callSite.x, y, callSite.z)
  walker.root.rotation.y = -Math.PI - 0.24
  const responseStart = 3.23
  const accents = e.both
    ? [0, 0.36, 0.55, 0.75, 0.96, 1.33, 1.52, 1.65, 1.82, 2.02, 2.27, 2.44, 2.63, 2.8]
    : [0, 0.21, 0.36, 0.57, 0.73, 1.11, 1.28, 1.47, 1.61, 1.82, 2.01, 2.28, 2.43, 2.59, 2.77]
  let syllable = 0
  for (const [i, at] of accents.entries()) {
    const delta = (t - responseStart - at) / (0.072 + 0.021 * ((i * 3) % 4))
    syllable = Math.max(syllable, (0.48 + ((i * 7) % 5) * 0.119) * Math.exp(-delta * delta))
  }
  walker.update(
    dt,
    0,
    0,
    g.helmet !== false,
    (-0.45 + (smile + 0.45) * ease) * (1 - 0.36 * end),
    gaze,
    syllable
  )
  const { body, head, sides } = walker
  body.rotation.set(0.012 * Math.sin(t * 2.65), -0.212 + 0.251 * ease, -0.016)
  head.rotation.set(
    -0.104 + 0.167 * ease - 0.055 * Math.sin(3.32 * t) * answer - 0.132 * end,
    0.205 - 0.283 * ease + 0.222 * end,
    -0.045 - 0.072 * active + 0.041 * answer
  )
  const hand = sides[1]
  const near = target.set(g.helmet === false ? 0.106 : 0.132, -0.024, -0.018)
  near.applyQuaternion(head.quaternion).add(head.position)
  near.lerp(pole.set(0.208, -0.138, -0.088), 1 - active)
  pole.set(0.824, -0.722, -0.985)
  reach(hand, target, pole)
  hand.hand.userData.grip(0.236 - 0.083 * active, 0.22 - 0.115 * active)
  sides[0].elbow.rotation.x = 0.255 + 0.172 * active
}
export function callCamera(camera, g, motion) {
  const e = g.echo,
    c = e.arrival
  const aspect = camera.aspect,
    vertical = aspect < 0.99
  if (e.phase === 'parking') {
    const u = motion ? smooth(c.elapsed / c.duration, 0.01, 0.97) : 0.5
    const range = vertical ? 1.36 : 1
    camera.position.set(g.x + (2.52 + 2.84 * u) * range, 2.41 + u * 1.84, g.z - (6.2 + 1.87 * u) * range)
    camera.lookAt(g.x, 0.91 + u * 1.82, g.z + 1.16 + u * 4.09)
    camera.fov = vertical ? 63 : 51
    return
  }
  const t = c.elapsed,
    u = motion ? smooth(t, 0, 6.42) : 0.5
  const r = 1.59 - 0.416 * u
  const a = 0.772 - 0.413 * u
  camera.position.set(
    callSite.x - r * Math.sin(a),
    1.673 + y + 0.052 * (1 - u),
    callSite.z + r * Math.cos(a)
  )
  const x = callSite.x + (vertical ? 0.018 : 0.173) * (1 - 0.57 * u)
  camera.lookAt(x, 1.429 + y + 0.12 * u, callSite.z - 0.044)
  const half = (0.475 - 0.179 * u) * (vertical ? 1.52 : 1)
  camera.fov = (360 / Math.PI) * Math.atan(half / r)
}
