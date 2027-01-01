import { vehicleFit } from './vehicle-fit.js'
const original = [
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
    className: 'HATCH',
    summary: '초반 가속이 빠른 소형 해치백. 좁은 모퉁이를 빠르게 돕니다.',
    colors: [
      ['청록', 0x009887],
      ['산호', 0xfa4d42],
      ['은행 잎', 0xffac19],
      ['연보라', 0x986ddd],
      ['한강', 0x1743c1],
    ],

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
    className: 'SEDAN',
    summary: '4도어 세단. 강한 재가속과 긴 휠베이스로 큰길을 안정적으로 달립니다.',
    colors: [
      ['빙하', 0xc9d7de],
      ['단풍', 0xb71923],
      ['옥빛', 0x03766d],
      ['자정', 0x131d38],
      ['유자', 0xfab82d],
    ],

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
// Keep the first three save slots and ride links stable.
const extra = [
  [
    '서울 택시',
    'TAXI',
    '승객을 태우는 주황색 세단. 부드럽게 출발하고 큰길에서 속도를 유지합니다.',
    0xff7a26,
    42,
    54,
    10.9,
    4.9,
    24,
    0.0052,
    17,
  ],
  [
    '도심 SUV',
    'SUV',
    '높은 시야와 넓은 차체. 차로를 바꿀 때 옆 차를 살피세요.',
    0xa7d6d9,
    44,
    55,
    10.5,
    5.1,
    24,
    0.0051,
    17,
  ],
  [
    '승합차',
    'VAN',
    '앞쪽 운전석과 긴 휠베이스. 뒷바퀴가 모퉁이를 지날 때까지 넓게 도세요.',
    0xeceff5,
    39,
    49,
    9.8,
    5.65,
    23,
    0.0059,
    16,
  ],
  [
    '배송 트럭',
    'TRUCK',
    '푸른 운전석과 흰 적재함. 높은 시점에서 골목을 살필 수 있습니다.',
    0x3675da,
    37,
    47,
    9.6,
    5.2,
    22,
    0.0061,
    15,
  ],
  [
    '시내버스',
    'BUS',
    '전장 11.57 m의 대형 버스. 넓게 회전하고 정류장 앞에서 미리 감속하세요.',
    0x2761c4,
    35,
    44,
    9.1,
    9.2,
    21,
    0.0062,
    14,
  ],
  [
    '순찰차',
    'PATROL',
    '점멸하는 경광등과 높은 제동력으로 추격에 적합합니다.',
    0xf1f4f7,
    48,
    60,
    12,
    4.5,
    27,
    0.0048,
    18,
  ],
  [
    '배달 스쿠터',
    'SCOOTER',
    '두 바퀴로 좁은 길을 누비세요. 속도와 회전 방향에 따라 몸을 기울입니다.',
    0xf4eddd,
    34,
    43,
    12.6,
    2.85,
    25,
    0.0072,
    14,
  ],
].map(([name, className, summary, color, top, boost, sprint, turn, brake, resistance, impulse]) => ({
  name,
  code: 'SEOUL  /  ' + className,
  className,
  summary,
  top,
  boost,
  sprint,
  turn,
  brake,
  resistance,
  impulse,
  colors: [
    ['기본 도장', color],
    ['심야', 0x24304b],
    ['석류', 0xaa2e3e],
    ['비취', 0x167970],
    ['유자', 0xffb929],
  ],
}))
export const fleet = [...original, ...extra].map((spec, i) => {
  const fit = vehicleFit[i]
  const { length, width, key } = fit
  const half = i === 7 ? 1.26 : width * 0.48
  const envelope = fit.bike
    ? [0.86, 0.65, 0.75, 1.42, 3.3]
    : (spec.envelope ?? [half + 0.11, length * 0.5 - half, half, half + 1.01, length * 0.5 + 2.26])
  return { ...spec, fit, key, length, width, envelope }
})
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
