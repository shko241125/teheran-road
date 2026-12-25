// All playback uses existing recordings produced for this game by Sound.
// No oscillators, microphone, or third-party audio services.
import { climate } from './weather.js'
const byId = (id) => document.getElementById(id)
const shortClips = ['radio', 'glint', 'bump', 'door', 'boots', 'skid']
const tracks = ['music', 'pursuit', 'engine', 'rain']
const clamp = (v) => Math.max(0, Math.min(1, v))
const levels = { music: 0.65, engine: 0.77, effects: 0.7 }
export function mixer(notify) {
  let ac,
    on = false,
    paused = false,
    started = false,
    crossfade = 0,
    surge = 0,
    lastRate = 0,
    version = 0,
    lastStep = -1,
    stepIndex = 0,
    skidding = false,
    rainGain = 0,
    footfalls = 0,
    skids = 0
  let shelter
  const clips = {},
    sounds = {},
    gains = {},
    recent = {},
    voices = new Set()
  let lastEvent = '',
    played = 0,
    blocked = false
  try {
    const saved = JSON.parse(localStorage.getItem('blackout-levels') || '{}')
    for (const k in levels) if (Number.isFinite(saved[k])) levels[k] = clamp(saved[k])
  } catch {}
  for (const key in levels) {
    const f = byId(key + 'Level')
    f.value = Math.round(levels[key] * 100)
    f.oninput = () => {
      levels[key] = f.valueAsNumber / 100
      try {
        localStorage.setItem('blackout-levels', JSON.stringify(levels))
      } catch {}
    }
  }
  function level(key, v) {
    if (gains[key]) gains[key].gain.setTargetAtTime(clamp(v), ac.currentTime, 0.037)
    else sounds[key].volume = clamp(v)
  }
  function start() {
    if (started) return
    started = true
    try {
      ac = new (globalThis.AudioContext || globalThis.webkitAudioContext)()
    } catch {}
    for (const id of tracks) {
      const s = (sounds[id] = byId(id))
      s.preservesPitch = false
      s.volume = 1
      if (ac) {
        const side = ac.createMediaElementSource(s)
        const gain = (gains[id] = ac.createGain())
        gain.gain.value = 0
        if (id === 'rain') {
          shelter = ac.createBiquadFilter()
          shelter.type = 'lowpass'
          shelter.frequency.value = 3700
          side.connect(shelter)
          shelter.connect(gain)
        } else side.connect(gain)
        gain.connect(ac.destination)
      } else s.volume = 0
    }
    if (ac) {
      for (const id of shortClips) {
        fetch(byId('samples').dataset[id])
          .then((r) => r.arrayBuffer())
          .then((b) => ac.decodeAudioData(b))
          .then((buffer) => {
            clips[id] = buffer
          })
          .catch(() => {
            blocked = true
          })
      }
    }
  }
  function stopVoices() {
    for (const v of voices) {
      try {
        v.stop()
      } catch {}
    }
    voices.clear()
  }
  function state(enabled, pause) {
    on = enabled
    paused = pause
    const value = ++version
    if (on && !paused) {
      start()
      ac?.resume().catch(() => {
        blocked = true
      })
      for (const k of tracks) {
        sounds[k].play().catch((e) => {
          if (version !== value || e.name === 'AbortError') return
          if (!blocked) notify('오디오 재생을 허용해 주세요')
          blocked = true
        })
      }
    } else if (started) {
      for (const k of tracks) sounds[k].pause()
      stopVoices()
      ac?.suspend().catch(() => {})
    }
  }
  function cue(id, volume, rate = 1, offset = 0, duration) {
    if (!ac || !clips[id] || !levels.effects || voices.size >= 8) return
    const src = ac.createBufferSource(),
      gain = ac.createGain()
    src.buffer = clips[id]
    src.playbackRate.value = rate
    gain.gain.value = volume * levels.effects
    src.connect(gain)
    gain.connect(ac.destination)
    src.onended = () => {
      src.disconnect()
      gain.disconnect()
      voices.delete(src)
    }
    voices.add(src)
    if (duration === undefined) src.start(0, offset)
    else src.start(0, offset, duration)
    if (id === 'boots') footfalls++
    if (id === 'skid') skids++
    lastEvent = id
    played++
  }
  function event(name, value = 1) {
    if (!on || paused || !started) return
    const t = performance.now()
    if (t - (recent[name] ?? -1000) < 135) return
    recent[name] = t
    if (name === 'crash') cue('bump', 0.41 + 0.45 * value, 0.85 + 0.18 * value)
    if (name === 'door') cue('door', 0.78)
    if (name === 'land') cue('boots', 0.91, 0.81, 0.32, 0.31)
    if (name === 'surge') {
      surge = 1
      cue('glint', 0.63, 1.16)
    }
    if (name === 'open' || (name === 'radio' && t - (recent.pickup || 0) > 420)) cue('radio', 0.23, 0.79)
    if (['pickup', 'checkpoint', 'clear', 'break'].includes(name)) cue('glint', 0.54)
    if (name === 'near') cue('glint', 0.22, 1.21)
    if (name === 'lost' || name === 'miss' || name === 'fail') cue('radio', 0.44, 0.57)
  }
  let active = false
  function update(g, dt, stride, controls) {
    if (!on || paused || !started) return
    const phone = g.echo?.phase === 'call'
    const interior = !g.walk && !phone
    const chase = g.stage === 5 || !!g.chaser || (g.stage === 7 && g.echo.index < 3)
    const wet = climate(g).rain
    rainGain = levels.effects * Math.sqrt(wet) * (interior ? 0.56 : 1.13)
    level('rain', rainGain)
    if (shelter) shelter.frequency.setTargetAtTime(interior ? 3200 : 14900, ac.currentTime, 0.16)
    // Sample the phase of the actual boots. Pauses, turns, jumps and low
    // frame rates cannot accumulate a timer backlog.
    const step = stride ? Math.floor(stride.cycle * 2) : -1
    if (
      stride &&
      !g.interaction &&
      stride.motion > 0.21 &&
      step !== lastStep &&
      lastStep !== -1 &&
      !stride.air
    ) {
      const speed = clamp(Math.abs(stride.speed) / 6.35)
      stepIndex = (stepIndex + 3) % 7
      const pitch = 0.932 + 0.104 * speed + (stepIndex % 3) * 0.028
      cue('boots', 0.48 + 0.255 * speed, pitch, 0.32 * stepIndex, 0.315)
    }
    lastStep = step
    const skid = !!(
      interior &&
      g.speed > 57 &&
      controls?.brake &&
      g.stun <= 0 &&
      g.echo?.phase !== 'parking'
    )
    if (skid && !skidding && performance.now() - (recent.skid ?? -2000) > 1740) {
      recent.skid = performance.now()
      cue('skid', 0.29 + 0.16 * clamp(g.speed / 185), 1.06 + wet * 0.18)
    }
    skidding = skid
    if (chase && !active && sounds.pursuit.readyState >= 1) sounds.pursuit.currentTime = 0
    active = chase
    crossfade += ((chase ? 1 : 0) - crossfade) * (1 - Math.exp(-2.25 * dt))
    const background = levels.music * (g.interaction || phone ? 0.47 : g.walk ? 0.72 : 1)
    level('music', background * 0.76 * Math.sqrt(1 - crossfade))
    level('pursuit', background * 0.61 * Math.sqrt(crossfade))
    surge = Math.max(0, surge - dt * 1.55)
    const rpm = g.speed * 0.012
    const rate = Math.min(2.78, 0.74 + rpm * 0.84 + 0.36 * surge)
    if (Math.abs(lastRate - rate) > 0.022) {
      sounds.engine.playbackRate = rate
      lastRate = rate
    }
    const idling = g.walk ? 0 : g.stage === 1 ? 0.23 : 0.49
    level('engine', !interior ? 0 : levels.engine * (idling + Math.min(0.36, g.speed / 265) + surge * 0.46))
  }
  return {
    state,
    event,
    update,
    status: () => ({
      enabled: on,
      paused,
      started,
      samples: Object.keys(clips).length,
      context: ac?.state,
      played,
      lastEvent,
      footfalls,
      skids,
      rainGain,
      blocked,
      crossfade,
      levels: { ...levels },
    }),
  }
}
