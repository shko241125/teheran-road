import { clamp, stepTime as dt } from './sim.js'
import { strideLength } from './sidestep.js'

// A 132 m run on the pedestrian forecourt. The same motion controller,
// swept clearance, joint poses and jump arc as free roam move the runner.
export const plaza = { x: 137, z: 2462, finish: 269 }
export const route = [-1, 0, 1, null, 0, -1, null, 0, 1, null].map((lane, i) => ({
  x: plaza.x + 14 + 12 * i,
  z: plaza.z + strideLength * lane,
  lane,
  jump: lane === null,
}))
// Keep the cue at a fixed landmark: slowing gives more real time to react.
export const approach = 7.06
export function openPaper(g) {
  g.newRun()
  g.stage = 8
  g.walk = true
  g.car = { x: plaza.finish + 7, z: plaza.z + 2.7, a: Math.PI / 2 }
  g.s.set([plaza.x, plaza.z, Math.PI / 2, 0, 0])
  g.paper = {
    phase: 'ready',
    index: 0,
    hits: 0,
    chain: 0,
    combo: 0,
    precision: 0,
    mask: 0,
    target: 0,
    turn: 0,
    held: false,
    queued: 0,
    choice: 0,
    elapsed: 0,
    blink: 0,
    message: '',
    score: 0,
  }
  g.say('byeol', '언니, 우리 어릴 때 종이비행기로 편지 주고받던 거 기억나?', 6.6)
}
export function paperPrompt(p) {
  return (
    { ready: '출발', run: '도약', choice: '보내기', sent: '건너뛰기', miss: '재도전' }[p.phase] || '복귀'
  )
}
function begin(g) {
  g.paper.phase = 'run'
  g.moving = true
  g.say('byeol', '광장에 내 편지 숨겨 뒀어. 일곱 조각을 모으면 읽을 수 있어.', 4.4)
}
export function paperAction(g) {
  const p = g.paper
  if (p.phase === 'ready') return begin(g)
  if (p.phase === 'run') p.queued = 10
  if (p.phase === 'miss') return openPaper(g)
  if (p.phase === 'sent') return finish(g)
  if (p.phase !== 'choice') return
  if (!p.choice) {
    g.notify('왼쪽이나 오른쪽으로 답장을 먼저 고르세요')
    return
  }
  p.phase = 'sent'
  p.elapsed = 0
  g.say(
    'haesol',
    p.choice < 0 ? '별아, 집에 가자. 내가 오늘 설거지할게.' : '한 바퀴만 더 돌까? 이번엔 네가 길을 정해.',
    3.15
  )
  g.effect('pickup')
}
function finish(g) {
  const p = g.paper
  p.phase = 'done'
  g.paperReplies |= p.choice < 0 ? 1 : 2
  g.paperBest = Math.max(g.paperBest, p.score)
  g.reward(17, true)
  if (p.hits === route.length && g.time < 23) g.reward(18, true)
  if (g.paperReplies === 3) g.reward(19, true)
  g.radio = null
  g.effect('finish')
  g.stage = 4
  g.completed = true
  g.resetCamera = true
}
// Lateral moves are queued to the next free footfall. Holding a key never
// moves more than one lane. Rapid taps still allow a two-lane correction.
export function paperControls(g, c) {
  const p = g.paper
  const side = Math.sign(c.turn || c.dodge || 0),
    edge = side && side !== p.turn
  p.turn = side
  if (p.phase === 'ready' && c.gas > 0) begin(g)
  if (p.phase === 'choice' && edge) p.choice = side
  if (p.phase !== 'run') return {}
  if (edge) p.target = clamp(p.target + side, -1, 1)
  const next = route[p.index]
  const slow = c.gas < 0
  const dist = next?.x - g.x
  const pressed = !!(c.boost || c.brake)
  if (pressed && !p.held) p.queued = 10
  p.held = pressed
  const speed = slow ? 3.86 : 6.35
  // Fit launch to the runner's present speed before changing gait, since the
  // leap preserves its take-off momentum even when the brake is released.
  const lead = Math.max(3.86, g.s[3]) * 0.5
  if (p.queued > 0 && next?.jump && dist > lead && dist <= approach + 0.26) p.queued = 60
  let boost = false,
    dodge = 0
  if (!g.jump && !g.dodge) {
    if (p.queued > 0) {
      if (!next?.jump || dist <= lead || dist > approach + 0.26) {
        boost = true
        p.queued = 0
      }
    } else if (g.physicsTime >= g.nextDodge) {
      const delta = plaza.z + p.target * strideLength - g.z
      if (Math.abs(delta) > 0.9) dodge = Math.sign(delta)
    }
  }
  if (p.queued > 0) p.queued--
  return { gas: speed / 6.35, brake: true, guided: true, dodge, boost }
}
export function updatePaper(g) {
  const p = g.paper
  if (p.blink > 0) p.blink -= dt
  if (p.phase === 'sent') {
    const old = p.elapsed
    p.elapsed += dt
    if (old < 3.15 && p.elapsed >= 3.15)
      g.say(
        'byeol',
        p.choice < 0
          ? '그럼 난 계란말이. 끝에 바삭한 데는 언니 거야.'
          : '좋아. 다음 모퉁이에서 왼쪽이야. 천천히 가자.',
        3.75
      )
    if (p.elapsed > 6.94) finish(g)
    return
  }
  if (p.phase !== 'run') return
  g.time += dt
  const gate = route[p.index]
  if (gate && g.x >= gate.x) {
    const delta = Math.abs(g.z - gate.z)
    const y = g.jump?.height || 0
    const hit = gate.jump ? y >= 0.105 : delta <= 0.81
    const precise = hit && (gate.jump ? y > 0.37 : delta < 0.18)
    if (hit) {
      p.mask |= 1 << p.index
      p.hits++
      p.chain++
      p.combo = Math.max(p.combo, p.chain)
      if (precise) p.precision++
      p.message = p.chain > 1 ? '연속 ' + p.chain + '개' : gate.jump ? '도약 성공' : '조각 회수'
      g.effect('pickup')
    } else {
      p.chain = 0
      p.message = gate.jump ? '선을 넘기 전에 도약' : '조각을 놓쳤어요'
      g.effect('miss')
    }
    p.blink = 0.74
    p.index++
    if (p.index === 4) g.say('haesol', '이거, 네가 접은 파란 비행기잖아.', 2.6)
    if (p.index === 7)
      g.say(
        'byeol',
        p.hits >= 6 ? '거의 다 왔어. 맨 끝에서 하늘 봐.' : '노란 선이 가까워지면 뛰어올라 봐.',
        2.85
      )
  }
  if (g.x < plaza.finish) return
  p.queued = 0
  p.blink = 0
  p.phase = p.hits >= 7 ? 'choice' : 'miss'
  p.score =
    p.hits * 70 +
    p.precision * 15 +
    p.combo * 10 +
    Math.max(0, 50 - Math.round(Math.max(0, g.time - 21) * 4))
  g.s[3] = 0
  if (p.phase === 'choice') {
    g.say('byeol', '오늘 내 생일 소원은 언니랑 같이 퇴근하는 거야. 이제 어디로 갈까?', 8)
  } else {
    g.say('byeol', '종이가 바람에 흩어졌어. 천천히 가도 괜찮아.', 5.2)
  }
}
export function paperText(g) {
  const p = g.paper
  const title = '04  /  별의 답장'
  if (p.phase === 'ready')
    return [title, '종이비행기 조각을 따라가세요', '10개 중 7개 회수  ·  출발하면 자동 달리기']
  if (p.phase === 'run')
    return [
      title + '　' + p.hits + ' / 10',
      p.hits >= 7 ? '편지가 열렸습니다' : '조각 ' + (7 - p.hits) + '개 더 모으기',
      g.time.toFixed(1) + '초    ·    최장 연속 ' + p.combo + '개',
    ]
  if (p.phase === 'choice')
    return [
      title,
      '별에게 보낼 답장',
      p.choice < 0 ? '집에 가자' : p.choice > 0 ? '한 바퀴 더' : '왼쪽 또는 오른쪽을 선택하세요',
    ]
  if (p.phase === 'miss')
    return [
      title,
      '편지에 조각 ' + (7 - p.hits) + '개가 모자라요',
      '회수 ' + p.hits + ' / 10   ·   천천히 다시 도전해 보세요',
    ]
  return [title, '답장을 보냈습니다', p.hits + ' / 10    ·    ' + p.score + '점']
}
export function paperCoach(g, touch) {
  const p = g.paper,
    use = (msg) => ({ code: 'KeyE', msg: touch ? msg : 'E　' + msg })
  if (p.phase === 'ready') return use('출발')
  if (p.phase === 'miss') return use('재도전')
  if (p.phase === 'choice') return p.choice ? use('보내기') : { msg: '←   답장 선택   →' }
  if (p.phase !== 'run') return null
  const gate = route[p.index]
  if (!gate) return null
  if (gate.jump) {
    if (g.jump) return { msg: '도약 중' }
    if (p.queued) return { msg: '도약 준비' }
    const now = gate.x - g.x <= approach
    return {
      code: now ? (touch ? 'KeyE' : 'ShiftLeft') : undefined,
      msg: now ? (touch ? '지금 도약' : 'Shift　지금 도약') : '노란 선에서 도약',
      urgency: now,
    }
  }
  const turn = gate.lane - p.target
  if (!turn) return { msg: '그대로 직진' }
  return {
    code: turn < 0 ? 'KeyA' : 'KeyD',
    msg: (turn < 0 ? '← 왼쪽' : '오른쪽 →') + (Math.abs(turn) > 1 ? ' 두 번' : ' 한 번'),
  }
}
