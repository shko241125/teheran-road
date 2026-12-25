import { pronunciation, poseAt } from './diction.js'

// A silent, subtitled radio performance. Each thought has room for a reply.
// The cue, mouth and caption all use the inspection clock, including pauses.
export const transmissions = [
  { text: '별아, 내 말 들리니?', time: 4.4, feeling: -0.81, gaze: 0.48, nod: -0.049 },
  { text: '나 지금 삼성역이야.', time: 3.32, feeling: -0.32, gaze: -0.51, nod: 0.073 },
  { text: '보라색 우산 기억나?', time: 3.85, feeling: 0.34, gaze: 0.35, nod: -0.024 },
  { text: '오늘은 내가 마중 갈게.', time: 4.21, feeling: 0.74, gaze: -0.16, nod: 0.072 },
]
let span = 0
for (const msg of transmissions) {
  msg.start = span
  msg.score = pronunciation(msg.text, Math.min(2.85, msg.time - 1.09))
  span += msg.time
}
export const broadcastLength = span
const clip = (x) => Math.min(1, Math.max(0, x))
const ease = (x) => {
  x = clip(x)
  return x * x * (3 - 2 * x)
}
const pulse = (t, radius) => ease(1 - Math.abs(t) / radius)
export function radioCue(t) {
  const play = ((t % span) + span) % span
  const k = transmissions.findIndex((m) => play < m.start + m.time)
  const idx = k < 0 ? 0 : k
  const current = transmissions[idx],
    previous = transmissions[(idx + 3) % 4]
  const elapsed = play - current.start
  const start = 0.165
  const shape = poseAt(current.score, elapsed - start)
  const progress = clip(elapsed / current.time)
  const listen = pulse(progress - 0.796, 0.235)
  const emphasis = pulse(elapsed - 0.56, 0.433) + 0.55 * pulse(elapsed - 1.98, 0.471)
  const change = ease((elapsed + 0.02) / 0.51)
  const expression = previous.feeling + (current.feeling - previous.feeling) * change
  const gaze = previous.gaze + (current.gaze - previous.gaze) * ease(elapsed / 0.26)
  return {
    ...shape,
    idx,
    text: current.text,
    progress,
    elapsed,
    expression: expression * (0.86 + 0.13 * emphasis),
    gaze: gaze * (0.7 + 0.3 * emphasis) - 0.36 * listen * (idx % 2 ? -1 : 1),
    pitch: current.nod * emphasis - 0.037 * listen,
    turn: 0.061 * (gaze - current.gaze * listen) + 0.047 * listen,
    lean: (0.034 * emphasis - 0.056 * listen) * (idx % 2 ? -1 : 1),
    down: 3.64 * listen - 1.23 * emphasis,
    listening: elapsed >= current.score.end + start,
  }
}
