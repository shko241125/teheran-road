import { callGesture } from './ear-contact.js'
import { clamp } from './sim.js'
import { branch, exchange, replyPose } from './farewell.js'
import { callSite, endingShot } from './echo.js'
import { curbY } from './footpaths.js'
const $ = (id) => document.getElementById(id)
const smooth = (x, a, b) => {
  const t = clamp((x - a) / (b - a), 0, 1)
  return t * t * (3 - 2 * t)
}
const y = Math.max(0.048, curbY(callSite.x, callSite.z))
export function callHUD(g) {
  const e = g.echo,
    garden = !!g.grove?.film,
    show = garden || (g.stage === 7 && endingShot(e))
  document.body.classList.toggle('last-call', show)
  $('callStrip').hidden = !show
  if (!show) return
  const row = garden
    ? [g.radio?.who === 'byeol' ? '윤별  ·  02:19' : '윤해솔  ·  02:19', g.radio?.line || '']
    : e.phase === 'parking'
      ? [
          '삼성역 1번 출구',
          e.both ? '두 회선 모두 복구' : e.primary === 'station' ? '승강기 전력 복구' : '막차 전력 복구',
        ]
      : exchange[branch(e)][e.arrival.replied ? 1 : 0]
  for (const [i, name] of ['callWho', 'callWords'].entries()) {
    if ($(name).textContent !== row[i]) $(name).textContent = row[i]
  }
}
export function poseLastCall(walker, g, dt) {
  const e = g.echo,
    t = e.arrival.elapsed
  const { ease, end, active, pitch, yaw, lean } = callGesture(t)
  const smile = e.both ? 0.98 : e.primary === 'shuttle' ? 0.42 : 0.6
  const gaze = 0.65 - 0.98 * ease + 0.54 * end
  walker.root.visible = true
  walker.root.position.set(callSite.x, y, callSite.z)
  walker.root.rotation.y = -Math.PI - 0.24
  walker.update(
    dt,
    0,
    0,
    g.helmet !== false,
    (-0.45 + (smile + 0.45) * ease) * (1 - 0.36 * end),
    gaze,
    0,
    0,
    { voice: replyPose(e) }
  )
  const { body, head, sides } = walker
  body.rotation.set(0.012 * Math.sin(t * 2.65), -0.212 + 0.251 * ease, -0.016)
  head.rotation.set(pitch, yaw, lean)
  walker.listen(g.helmet !== false, active)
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
