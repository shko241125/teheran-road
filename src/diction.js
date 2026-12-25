// The three controls are relative blend weights, not measurements.
// 'wide' acts on both corners while 'round' raises the lip ridges.
// Build phonetic gestures from the Korean subtitle. No microphone or
// recorded actor is needed. Numbers outside 219 use digit names.
const shapes = {
  a: [0.94, 0.03, 0.11],
  ae: [0.69, 0, 0.61],
  eo: [0.79, 0.09, 0.07],
  e: [0.59, 0.015, 0.67],
  o: [0.52, 0.85, 0],
  u: [0.36, 1, 0],
  eu: [0.31, 0.02, 0.33],
  i: [0.33, 0, 0.93],
}
const closed = [0, 0, 0]
const vowels = [
  'a',
  'ae',
  'ia',
  'iae',
  'eo',
  'e',
  'ieo',
  'ie',
  'o',
  'oa',
  'oae',
  'oe',
  'io',
  'u',
  'ueo',
  'ue',
  'ui',
  'iu',
  'eu',
  'eui',
  'i',
]
const leading = new Set([6, 7, 8, 17])
const ending = new Set([10, 14, 16, 17, 18, 26])
const rest = { jaw: 0, round: 0, spread: 0, drive: 0, seal: 0, index: -1 }
const ease = (x) => x * x * (3 - 2 * x)
const mix = (a, b, f) => a + (b - a) * f
const clamp = (x) => Math.min(1, Math.max(0, x))
export function decompose(c) {
  const code = c.codePointAt(0) - 0xac00
  if (!(code >= 0 && code < 11172)) return null
  const onset = Math.floor(code / 588),
    nucleus = Math.floor((code % 588) / 28),
    coda = code % 28
  const v = vowels[nucleus]
  const split = shapes[v] ? null : v === 'eui' ? 'eu' : v[0]
  return {
    onset,
    nucleus,
    coda,
    attack: leading.has(onset),
    release: ending.has(coda),
    glide: split ? shapes[split] : null,
    vowel: shapes[split ? v.slice(split.length) : v],
  }
}

export function pronunciation(text, available = Infinity) {
  const beats = [],
    frames = []
  let units = 0,
    index = 0
  for (const ch of text
    .normalize('NFC')
    .replaceAll('219번', '이백십구번')
    .replace(/[0-9]/g, (d) => '영일이삼사오육칠팔구'[+d])) {
    const syllable = decompose(ch)
    if (syllable) {
      const step = 1 + (syllable.coda ? 0.094 : 0) + (syllable.glide ? 0.091 : 0)
      beats.push({ ...syllable, letter: ch, index, units, step })
      units += step
    } else if (/[.,…!?，]/.test(ch)) units += ch === ',' ? 0.52 : 0.88
    else if (/\s/.test(ch)) units += 0.135
    index++
  }
  const unit = Math.min(0.266, Math.max(0, available) / (units + 0.98))
  const key = (x, pose, drive = 1, seal = 0) => {
    const [jaw, round, spread] = pose
    frames.push({ at: x * unit, jaw, round, spread, drive, seal })
  }
  key(0, closed, 0)
  for (const [i, b] of beats.entries()) {
    const start = 0.42 + b.units
    const stop = start + b.step
    const next = beats[i + 1]
    b.start = start * unit
    b.stop = stop * unit
    const [jaw, round, spread] = b.vowel
    const touch = b.attack || (beats[i - 1]?.release && start - beats[i - 1]?.stop / unit < 0.33)
    if (touch) key(start, [0, 0.1 * round, 0.04 * spread], 1, 1)
    else if (b.glide) key(start, [0.23, b.glide[1] * 0.83, b.glide[2] * 0.73])
    else key(start, [Math.min(0.24, jaw * 0.46), round * 0.53, spread * 0.51])
    if (b.glide && b.attack) key(start + 0.22, [0.22, b.glide[1] * 0.86, b.glide[2] * 0.67])
    b.peak = (start + 0.53 * b.step) * unit
    key(start + 0.53 * b.step, b.vowel)
    if (b.release) key(stop - 0.112, closed, 1, 1)
    else if (!next || next.units - b.units - b.step > 0.34)
      key(stop - 0.017, [0.065, round * 0.16, spread * 0.16])
    else if (next.attack) key(stop - 0.07, closed, 1, 1)
    else
      key(stop - 0.195, [
        jaw * 0.72,
        round * 0.69 + 0.21 * next.vowel[1],
        spread * 0.66 + 0.24 * next.vowel[2],
      ])
  }
  const end = (beats.at(-1)?.stop ?? 0) + 0.38 * unit
  key(end, closed, 0)
  return { text, beats, frames, end }
}
export function poseAt(score, t) {
  if (!score || !(t >= 0 && t < score.end)) return rest
  let lo = 0,
    hi = score.frames.length - 1
  while (hi - lo > 1) {
    const m = (lo + hi) >> 1
    if (score.frames[m].at <= t) lo = m
    else hi = m
  }
  const a = score.frames[lo],
    b = score.frames[hi]
  const f = ease(clamp((t - a.at) / (b.at - a.at)))
  const current = score.beats.find((v) => v.start <= t && t < v.stop)
  return {
    jaw: mix(a.jaw, b.jaw, f),
    round: mix(a.round, b.round, f),
    spread: mix(a.spread, b.spread, f),
    drive: mix(a.drive, b.drive, f),
    seal: mix(a.seal, b.seal, f),
    index: current?.index ?? -1,
  }
}
// A WeakMap keeps the visual timing with the precise message object even
// if a paused walk switches camera or changes equipment.
const messages = new WeakMap()
export function lineMotion(radio) {
  if (radio?.who !== 'haesol' || !radio.line) return null
  let score = messages.get(radio)
  if (!score) {
    const total = radio.duration ?? radio.left
    score = { timing: pronunciation(radio.line, total), total }
    messages.set(radio, score)
  }
  const shape = poseAt(score.timing, score.total - radio.left)
  return shape.drive ? shape : null
}
