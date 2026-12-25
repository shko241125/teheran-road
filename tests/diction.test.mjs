import test from 'node:test'
import assert from 'node:assert/strict'
import { decompose, pronunciation, poseAt, lineMotion } from '../src/diction.js'
import { radioCue, transmissions, broadcastLength } from '../src/walkie.js'
import { mouthStudy } from '../scripts/mouth-study.mjs'
import { construct } from '../src/head-mesh.js'

test('Modern Korean syllables have valid initials, vowel poses, finals and lip closures', () => {
  for (let i = 0; i < 11172; i++) {
    const u = decompose(String.fromCharCode(44032 + i))
    assert.equal((u.onset * 21 + u.nucleus) * 28 + u.coda, i)
    assert.equal(u.vowel.length, 3)
    assert.ok(u.vowel.every(Number.isFinite))
    if (u.glide) assert.ok(u.glide.every(Number.isFinite))
  }
  for (const c of [' ', '!', 'A', '1', '★']) assert.equal(decompose(c), null)
  assert.deepEqual(pronunciation('밤').beats, pronunciation('밤'.normalize('NFD')).beats)
  for (const s of '마바빠파') assert.equal(decompose(s).attack, true)
  for (const s of '맘밥앞') assert.equal(decompose(s).release, true)
})
test('Voice timing follows the message, releases the chin and leaves other speakers untouched', () => {
  const r = { who: 'haesol', line: '보리야, 이리 와. 같이 가자.', duration: 2.5, left: 2.5 }
  const track = pronunciation(r.line, 2.5)
  assert.ok(track.end <= 2.5)
  assert.equal(lineMotion(r), null)
  const [b, i] = track.beats
  const sample = (t) => {
    r.left = r.duration - t
    return lineMotion(r)
  }
  const attack = sample(b.start)
  assert.ok(attack.seal > 0.999 && attack.jaw < 0.001)
  const round = sample(b.peak)
  assert.ok(round.round > 0.81 && round.spread < 1e-12)
  const corner = sample(i.peak)
  assert.ok(corner.spread > 0.91 && corner.round < 1e-12)
  assert.deepEqual(lineMotion(r), corner)
  assert.equal(lineMotion({ ...r, who: 'byeol' }), null)
  assert.equal(sample(r.duration), null)
  const numeric = pronunciation('219번')
  assert.equal(numeric.beats.map((b) => b.letter).join(''), '이백십구번')
  for (const tiny of [0, 0.14, 1.1, 5.3]) {
    const clip = pronunciation('삼성역 219번이야. 맞아?', tiny)
    assert.ok(clip.end <= tiny)
    assert.equal(poseAt(clip, clip.end).jaw, 0)
  }
})
test('Each transmission has a gap for a reply. Mouth and glance stay bounded at arbitrary playback speeds', () => {
  const step = 1 / 360
  for (let t = -0.06; t < 2 * broadcastLength + 0.02; t += step) {
    const v = radioCue(t)
    for (const k of ['jaw', 'drive', 'round', 'spread', 'seal', 'progress'])
      assert.ok(v[k] >= 0 && v[k] <= 1, k + ' ' + t)
    assert.ok(v.round + v.spread <= 1.0000001)
    assert.ok(Math.abs(v.gaze) <= 1 && Math.abs(v.expression) <= 1)
    assert.ok(Math.abs(v.jaw - radioCue(t - step).jaw) < 0.15)
    assert.ok(Math.abs(v.turn - radioCue(t - step).turn) < 0.008)
    assert.ok(Math.abs(v.pitch - radioCue(t - step).pitch) < 0.01)
    if (v.listening) assert.equal(v.jaw, 0)
  }
  for (const [i, m] of transmissions.entries()) {
    assert.ok(radioCue(m.start + m.time - 0.27).listening)
    for (const b of m.score.beats) {
      const v = radioCue(m.start + 0.165 + b.peak)
      assert.equal(v.idx, i)
      assert.equal(v.text[v.index], b.letter)
      assert.ok(Math.abs(v.jaw - b.vowel[0]) < 1e-8)
    }
  }
})
test('Rounded and spread phonemes remain below the nose. Lip width and protrusion change in opposite directions', () => {
  const g = construct()
  const a = g.attributes
  let count = 0
  for (let i = 0; i < a.position.count; i++) {
    const x = a.position.getX(i),
      h = a.land.getY(i)
    const [round, wide] = g.morphAttributes.position.slice(3)
    if (h < 826 || h > 1060) {
      assert.equal(round.getZ(i), 0)
      assert.equal(wide.getX(i), 0)
    }
    if (a.land.getX(i) > 0.6 && Math.abs(h - 941) < 2 && x > 0.018 && x < 0.021) {
      assert.ok(round.getX(i) < -0.0038 && wide.getX(i) > 0.00265)
      assert.ok(round.getZ(i) < -0.001)
      count++
    }
  }
  assert.ok(count >= 3)
})
test('No crown shows through the moving envelope of four additional lip poses', () => {
  for (const [r, s] of [
    [1, 0],
    [0, 1],
    [0.57, 0.43],
    [0.5, 0],
    [0, 0.5],
  ]) {
    for (const p of mouthStudy(r, s)) {
      assert.equal(p.outside, 0)
      if (p.jaw <= 0.1) assert.equal(p.mm2, 0)
      if (p.jaw === 1) assert.ok(p.mm2 > 7)
    }
  }
})

import { exchange, replyPose } from '../src/farewell.js'
import { replyAt, hangUpAt } from '../src/echo.js'
test('Three ending replies match the player’s choice and the same fixed clock as the caption', () => {
  for (const [key, pair] of Object.entries(exchange)) {
    const line = pair[1][1]
    const track = pronunciation(line, hangUpAt - replyAt - 0.16)
    const e = {
      both: key === 'dual',
      primary: key === 'dual' ? 'shuttle' : key,
      arrival: { replied: false, elapsed: replyAt + 0.41 },
    }
    assert.equal(replyPose(e), null)
    e.arrival.replied = true
    for (const v of track.beats) {
      e.arrival.elapsed = replyAt + v.peak
      const pose = replyPose(e)
      assert.equal(pose.index, v.index)
      for (const [i, k] of ['jaw', 'round', 'spread'].entries())
        assert.ok(Math.abs(pose[k] - v.vowel[i]) < 1e-8)
    }
    e.arrival.elapsed = hangUpAt - 0.14
    assert.equal(replyPose(e), null)
  }
})

import { earStudy } from '../scripts/ear-study.mjs'
test('Fitted contact on both right gloves clears the two radio buttons as the hand retreats', () => {
  const clips = earStudy(undefined, 15)
  assert.equal(clips.length, 8)
  for (const r of clips) {
    assert.ok(r.pressed > 50)
    assert.ok(r.minGap >= 0 && r.minGap < 0.04, 'receiver plane')
    assert.ok(r.padMax < 0.025, 'index pad')
    assert.ok(r.wrist < 30 && r.bend < 158, 'wrist or elbow bend')
    assert.ok(r.stepDeg < 36, 'fast elbow turn')
  }
})
