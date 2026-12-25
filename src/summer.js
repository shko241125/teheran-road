import { clamp, stepTime as dt } from './sim.js'
import { hallPoint, hallSpace, tankX, tankZ, steelAngle } from './steel-plan.js'
import { angleDelta, center } from './world.js'

// A camera walk on the circular floor inlay. Angles are measured clockwise
// from the entry, as seen on screen. Simulation and photography share it.
export const orbitRadius = 4.36,
  cameraRadius = 7.84,
  lightDepth = 1.07,
  lightHeight = 2.31,
  shoulderAngle = 0.212
export const focusAngle = 0.124,
  preciseAngle = 0.031
export const memories = [
  {
    title: '접어 둔 여름',
    object: '종이배',
    bearing: 0.919,
    sway: 0,
    rate: 0,
    intro: '언니, 유리 안에 종이배가 반쪽만 보여. 옆으로 걸어 볼래?',
    who: 'haesol',
    reply: '네가 접은 배다. 소나기가 그치면 구두 상자에 한 척씩 말려 뒀지.',
  },
  {
    title: '막차의 창가',
    object: '219번',
    bearing: -1.176,
    sway: 0.066,
    rate: 1.44,
    intro: '그날은 배 한 척이 없어졌어. 219번 창가에 두고 내렸나 봐.',
    who: 'haesol',
    reply: '네가 잠들어서 한 정거장 더 갔던 날? 난 네가 깰까 봐 숨도 못 쉬었어.',
  },
  {
    title: '나란히',
    object: '물고기 한 쌍',
    bearing: 2.974,
    sway: 0.104,
    rate: 1.72,
    intro: '사실은 안 잤어. 언니 어깨에 조금만 더 기대고 싶었어.',
    who: 'byeol',
    reply: '그 배는 그날 창문에 붙여 뒀어. 비가 올 때마다 같이 달리라고.',
  },
]
export const orbitPoint = (a, r = orbitRadius) =>
  hallPoint(tankX - r * Math.sin(a), tankZ - r * Math.cos(a))
export function orbitAngle(x, z) {
  const [u, d] = hallSpace(x, z)
  return Math.atan2(tankX - u, tankZ - d)
}
export function lightAt(a, side) {
  const [x, z] = orbitPoint(a, lightDepth * side)
  // Half-sheets lie on rays from the camera through the virtual print.
  return { x, z, y: lightHeight, scale: 1 - (side * lightDepth) / cameraRadius }
}
export function openSummer(g) {
  g.visitSteel()
  g.stage = 9
  let last = 0,
    drift = 0
  const p = (g.summer = {
    phase: 'focus',
    index: 0,
    turn: 0,
    angle: 0,
    time: 0,
    feedback: 0,
    errors: 0,
    retakes: 0,
    points: [],
    pictures: [],
    fine: false,
    lit: false,
    get memory() {
      return memories[p.index]
    },
    get target() {
      const m = p.memory
      return m.bearing + m.sway * Math.sin(m.rate * drift)
    },
    get delta() {
      return angleDelta(p.angle, p.target)
    },
    get near() {
      return Math.abs(p.delta) <= focusAngle
    },
    get perfect() {
      return Math.abs(p.delta) <= preciseAngle
    },
    get score() {
      return (
        p.points.reduce((sum, v) => sum + v, 0) +
        (p.points.length === memories.length && !p.errors && !p.retakes ? 10 : 0)
      )
    },
    get silver() {
      return p.points.filter((v) => v === 330).length
    },
    get prompt() {
      return p.phase === 'review' ? (p.index === 2 ? '엽서' : '다음') : '촬영'
    },
    get words() {
      return [
        '05  /  유리 속의 여름',
        '0' + (p.index + 1) + '　' + p.memory.title,
        p.memory.object + '  ·  두 조각을 겹쳐 보세요',
      ]
    },
    advance,
    action,
    recover,
  })
  function ask() {
    p.phase = 'focus'
    p.fine = p.lit = false
    p.time = p.feedback = drift = last = 0
    g.say('byeol', p.memory.intro, 7)
  }
  function move() {
    const bodyAngle = p.angle - shoulderAngle
    const [x, z] = orbitPoint(bodyAngle)
    const inward = -Math.PI / 2 - steelAngle - bodyAngle
    const bias = (clamp((p.turn * orbitRadius) / 0.52, -1, 1) * Math.PI) / 2
    const goal = inward + bias
    const a = g.resetCamera ? goal : g.a + clamp(angleDelta(g.a, goal), -0.16, 0.16)
    g.s.set([x, z, a, Math.abs(p.turn) * orbitRadius, 0])
  }
  function recover() {
    if (p.phase === 'review') {
      p.points.pop()
      p.pictures.pop()
      p.retakes++
      p.phase = 'focus'
      p.time = 0
      g.radio = null
      g.effect('open')
    } else if (p.phase === 'focus') {
      p.angle = p.index ? memories[p.index - 1].bearing : 0
      p.turn = 0
      g.resetCamera = true
      ask()
      move()
    }
  }
  function advance(c) {
    // Keep the unscripted road outside running while walking along the arc.
    g.sim.run(0, 0, false, true, g.x - center(g.z), false)
    p.time += dt
    p.feedback = Math.max(0, p.feedback - dt)
    if (p.phase === 'focus') {
      const stick = clamp(c.turn || 0, -1, 1)
      const d = Math.abs(p.delta)
      p.fine = !!c.brake
      if (stick) g.moving = true
      if (g.moving) g.time += dt
      drift += dt * (p.fine ? 0.32 : 1)
      const speed = p.fine ? 0.216 : 0.358 + 0.852 * clamp((d - 0.12) / 0.255, 0, 1)
      // Give an unobstructed arc for circling either way. Releasing the
      // stick brakes over a few frames, without snapping to a solution.
      const max = (!stick || p.turn * stick < 0 ? 9.6 : 5.35) * dt
      p.turn += clamp(stick * speed - p.turn, -max, max)
      p.angle = angleDelta(0, p.angle + p.turn * dt)
      if (!p.lit && p.near && p.time - last > 0.38) {
        last = p.time
        g.effect('near')
      }
      p.lit = p.near
    }
    move()
  }
  function action() {
    if (p.phase === 'review') {
      if (p.time < 0.33) return
      if (p.index === memories.length - 1) {
        p.phase = 'done'
        g.summerBest = Math.max(g.summerBest || 0, p.score)
        g.reward(20, true)
        if (!p.errors && !p.retakes) g.reward(21, true)
        if (p.silver === 3) g.reward(22, true)
        g.radio = null
        g.stage = 4
        g.completed = true
        g.resetCamera = true
        g.effect('finish')
        return
      }
      p.index++
      ask()
      return
    }
    if (p.phase !== 'focus') return
    if (!p.near) {
      if (p.feedback > 0.89) return
      p.feedback = 1.16
      p.errors++
      g.effect('miss')
      return
    }
    const error = Math.abs(p.delta)
    // The 330-point badge must agree with the visible silver focus band.
    const fraction = (error - preciseAngle) / (focusAngle - preciseAngle)
    p.points.push(p.perfect ? 330 : 330 - Math.max(1, Math.round(80 * fraction)))
    p.phase = 'review'
    p.turn = p.time = p.feedback = 0
    p.fine = false
    g.s[3] = 0
    g.effect('pickup')
    g.say(p.memory.who, p.memory.reply, 60)
  }
  ask()
  move()
}
