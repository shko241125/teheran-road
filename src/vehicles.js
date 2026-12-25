import { fastback } from './fastback.js'
export const fleet = [
  {
    name: '해태 GT',
    code: 'HAETAE  /  GT',
    className: 'SPORT',
    summary: '직선에서 힘이 붙는 후륜 쿠페. 긴 추격에 유리합니다.',
    colors: [
      ['일몰', 0xff620c],
      ['강남의 밤', 0x232451],
      ['하얀 자작', 0xf1eee5],
      ['진달래', 0xeb2e71],
      ['라임', 0xb2e230],
    ],
    length: 4.74,
    width: 2.04,
    top: 51,
    boost: 63,
    sprint: 11.2,
    turn: 4.8,
    brake: 23,
    resistance: 0.0043,
    impulse: 18.5,
    envelope: [1.15, 1.28, 0.97, 1.99, 4.51],
  },
  {
    name: '모아 R',
    code: 'MOA  /  R',
    className: 'CITY EV',
    summary: '짧은 차체와 강한 초반 가속을 갖춘 전기 해치백. 좁은 모퉁이를 빠르게 돕니다.',
    colors: [
      ['청록', 0x009887],
      ['산호', 0xfa4d42],
      ['은행 잎', 0xffac19],
      ['연보라', 0x986ddd],
      ['한강', 0x1743c1],
    ],
    length: 3.79,
    width: 1.78,
    top: 43,
    boost: 55,
    sprint: 13.4,
    turn: 3.65,
    brake: 26.5,
    resistance: 0.00665,
    impulse: 20,
    envelope: [1.01, 1.05, 0.87, 1.86, 4.04],
  },
  {
    name: '설호 S',
    code: 'SEOLHO  /  S',
    className: 'RR COUPE',
    summary: '뒤에 엔진을 얹은 쿠페. 강한 재가속과 빠른 방향 전환으로 교차로를 빠져나갑니다.',
    colors: [
      ['빙하', 0xc9d7de],
      ['단풍', 0xb71923],
      ['옥빛', 0x03766d],
      ['자정', 0x131d38],
      ['유자', 0xfab82d],
    ],
    length: fastback.length,
    width: fastback.width,
    top: 48.5,
    boost: 59,
    sprint: 12.05,
    turn: 4.09,
    brake: 25.3,
    resistance: 0.00445,
    impulse: 17.9,
    envelope: [1.06, 1.245, 0.916, 1.913, 4.407],
  },
]
export const profileIndex = 1020
export const selectPaint = (i, c) => fleet[i]?.colors[c]?.[1] ?? fleet[i].colors[0][1]
export function installVehicle(g, id) {
  if (!Number.isInteger(id) || !fleet[id]) return false
  g.vehicleId = id
  g.s[profileIndex] = id
  const spec = fleet[id]
  g.vehicle = spec
  // Switching in the garage never grants speed, charge, or a new position.
  if (!g.walk) g.s[3] = Math.min(spec.boost, g.s[3])
  return true
}
