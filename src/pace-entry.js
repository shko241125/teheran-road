import leaders from '../data/pace.json' with { type: 'json' }
import { readPace, personal, guest, startPace } from './pace.js'
const storage = {
  getItem(key) {
    return localStorage.getItem(key)
  },
  setItem(key, value) {
    localStorage.setItem(key, value)
  },
}
export function openPace(g, mode = 'line', hash = '') {
  const line = readPace(leaders[g.vehicleId], 'line')
  const target =
    mode === 'again' && g.pace?.car === g.vehicleId
      ? g.pace.rival
      : mode === 'best'
        ? personal(g.vehicleId, storage)
        : mode === 'link'
          ? guest(hash)
          : null
  return startPace(g, line, target, storage)
}
