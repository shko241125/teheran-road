import { gates } from './episode.js'
import { rideNames } from './ride.js'
import { readSplits, splitKey, compressTrail, readTrail, trailPoint, traceLimit } from './pace-path.js'

// Only simulated travel and splits are encoded in the URL fragment.
// Personal bests are retained separately on this device, one per car.
const storeKey = (id) => 'nightline-pace-1-' + id
export const seconds = (ticks) => (ticks / 60).toFixed(2)
export function paceLink(base, game, code, lite) {
  if (!code) return ''
  const u = new URL(base)
  const id = game.vehicleId
  const params = new URLSearchParams({ mission: 'pace', ride: rideNames[id], paint: game.paint[id] })
  if (game.lighting === 2 && game.precip === 3) params.set('weather', 'shower')
  if (game.lighting === 1 && game.precip === 1) params.set('weather', 'sunset')
  if (lite) params.set('lite', '1')
  u.search = params.toString()
  u.hash = 'lap=' + code
  return u.href
}

export function readPace(code, kind = 'friend') {
  if (typeof code !== 'string' || code.length > 1560) return null
  const [raw, path, extra] = code.split('~')
  const splits = readSplits(raw)
  if (!splits || extra !== undefined) return null
  const frames = path ? readTrail(path, splits) : null
  return { key: frames ? code : raw, kind, splits, frames, total: splits.at(-1).total }
}
export function personal(id, storage) {
  try {
    return readPace(storage.getItem(storeKey(id)), 'best')
  } catch {
    return null
  }
}
export function guest(hash) {
  return /^#lap=[\w.~-]+$/.test(hash) && hash.length <= 1565 ? readPace(hash.slice(5)) : null
}
export function startPace(g, line, target, storage) {
  if (!line) throw Error('Missing pace line')
  g.startTrial(false)
  const car = g.vehicleId
  const splits = []
  let points = [trailPoint(g)]
  const rival = target || line
  const prior = personal(car, storage)
  const pace = (g.pace = {
    car,
    rival,
    prior,
    splits,
    line,
    delta: null,
    lastTick: 0,
    hide: false,
    label: rival.kind === 'friend' ? '친구' : rival.kind === 'best' ? '나' : '별',
    toggle(game) {
      if (this.rival.frames) {
        this.hide = !this.hide
        game.notify(this.hide ? '기록차 꺼짐' : '기록차 켜짐 · 충돌 없음')
      } else {
        game.notify('목표 ' + seconds(this.rival.total) + '초')
      }
    },
    words(game) {
      const behind = this.delta
      const name = rival.kind === 'best' ? '내 기록' : this.label + '의 기록'
      const elapsed = (game.time + game.penalties).toFixed(1) + '초'
      return [
        game.gate + 1 + ' / 10　·　삼성역',
        behind === null
          ? name + ' ' + seconds(rival.total) + '초'
          : behind === 0
            ? '같은 기록'
            : seconds(Math.abs(behind)) + '초 ' + (behind < 0 ? '앞섬' : '뒤짐'),
        game.moving ? '합계 ' + elapsed + '　벌점 +' + game.penalties : '출발하면 측정  ·  누락 +5초',
      ]
    },
    sample(game) {
      if (!points || !game.moving) return
      if (points.length > traceLimit || game.mission.recoveryCount || game.vehicleId !== car) points = null
      else points.push(trailPoint(game))
    },
    stamp(game, miss) {
      const tick = Math.round(game.time * 60)
      const total = tick + game.penalties * 60
      const index = splits.length
      splits.push({ tick, miss, total })
      this.delta = total - rival.splits[index].total
      this.lastTick = tick
    },
    finish(game) {
      const raw = splitKey(splits)
      const verified = readSplits(raw)
      const score = splits.at(-1).total
      const clean = game.vehicleId === car && !game.mission.recoveryCount
      this.won = score < rival.total
      this.record = clean && (!prior || score < prior.total)
      this.booked = false
      this.saved = false
      this.key = ''
      if (verified && game.vehicleId === car) {
        const path = compressTrail(points)
        const frames = readTrail(path, verified)
        this.key = raw + (frames ? '~' + path : '')
        this.hasTrail = !!frames
        if (this.record)
          try {
            storage.setItem(storeKey(car), this.key)
            this.saved = true
          } catch {}
      }
      points = null
      // A friend's editable goal can never change the badge conditions.
      if (clean && score < line.total && game.hits === gates.length && !game.mission.collisions) {
        this.booked = true
        game.reward(24, true)
      }
    },
  })
  return pace
}
