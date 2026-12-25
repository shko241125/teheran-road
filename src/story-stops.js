// The first drive still uses the bus stop, pedestrian exclusions and saved
// transmitter progress while optional story logic is in flight.
import { center, bearing } from './world.js'
import { clamp } from './sim.js'
export const links = [
  {
    start: 74,
    open: 208,
    deadline: 786,
    speed: 19,
    side: -1,
    line: ['control', '219번이 두 대로 떠. 삼성역으로 가는 보라색 차, 보여?'],
  },
  {
    start: 667,
    open: 829,
    deadline: 1420,
    speed: 23.5,
    side: 1,
    line: ['byeol', '언니, 저 목소리 기수 아저씨야. 같은 말을 계속 반복해.'],
  },
  {
    start: 1297,
    open: 1448,
    deadline: 2062,
    speed: 27,
    side: -1,
    line: ['driver', '회수된 예비 전지에 제 막차 호출이 남았군요. 그게 계속 전기를 끌어가고 있어요.'],
  },
]
export const endingShot = (e) => e?.phase === 'parking' || e?.phase === 'call'
export const parkingZ = 2590,
  parkingLane = -13.47
export const callSite = { x: center(parkingZ) - 17.98, z: parkingZ - 1.49 }
export const initial = () => ({
  version: 1,
  index: 0,
  perfect: 0,
  retries: 0,
  faults: 0,
  collisions: 0,
  elapsed: 0,
})
export function readEcho(data) {
  if (
    !data ||
    data.version !== 1 ||
    !Number.isInteger(data.index) ||
    data.index < 1 ||
    data.index > 3 ||
    !Number.isFinite(data.elapsed) ||
    data.elapsed <= 0 ||
    data.elapsed > 86400
  )
    return null
  const out = initial()
  for (const k of ['index', 'perfect', 'faults', 'retries', 'collisions']) {
    if (!Number.isInteger(data[k]) || data[k] < 0 || data[k] > 99999) return null
    out[k] = data[k]
  }
  if (data.perfect > out.index) return null
  out.z = clamp(
    Number.isFinite(data.z) ? data.z : links[data.index - 1].open,
    links[data.index - 1].open,
    links[data.index - 1].deadline
  )
  out.elapsed = data.elapsed
  return out
}
export const owner = { x: center(85) + 18.99, z: 85, a: 2.99 }
export const shelter = { x: center(74) + 13.43, z: 74, a: bearing(74), v: 0 }
export const onWheels = (r) => r?.phase === 'outbound' || r?.phase === 'inbound'
