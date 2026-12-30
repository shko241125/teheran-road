// Authored positions are metres along the projected Teheran corridor.
import { atGrove } from './grove-plan.js'
import { atSteel, inAtrium, hallSpace } from './steel-plan.js'
import { inCourt } from './glass-plan.js'
import { center, bearing } from './world.js'

export const spawn = 2477
export const stationBay = { x: center(1254) + 13.52, z: 1254 }
export const relay = { x: center(1240) + 18.86, z: 1240 }
export const finishLine = { x: center(56) + 6, z: 56 }
export const gates = [259, 508, 765, 1010, 1334, 1600, 1810, 2070, 2270, 2500].map((z, i) => ({
  z,
  x: center(z) - [6, 12, 4, 10, 4, 11, 4, 12, 4, 10][i],
}))

export const routeNames = { escort: '셔틀 호송', decoy: '회수차 유인' }
export const cast = {
  control: { name: '강도윤', role: '관제실', tile: 0 },
  byeol: { name: '한별', role: '219번 승객', tile: 1 },
  isol: { name: '한이솔', role: '복구 기사', tile: 2 },
  driver: { name: '박기수', role: '219번 기사', tile: 3 },
}
export const badges = [
  '주파수 추적',
  '선릉 복구',
  '역삼 도착',
  '길잡이',
  '미끼 작전',
  '완벽한 수신',
  '무사고',
  '게이트 마스터',
  '먼저 내민 손',
  '마지막 승객',
  '골목의 달인',
  '발맞추기',
  '유령 주파수',
  '한 층의 불빛',
  '막차는 간다',
  '두 갈래 빛',
  '주파수 장인',
  '별의 답장',
  '바람을 앞질러',
  '두 장의 편지',
  '물빛 엽서',
  '필름 세 컷',
  '은빛 초점',
  '두 시 십구 분',
  '빛보다 한 발',
]
export const badgeDetails = [
  '선릉역 도착',
  '주파수 조율 성공',
  '첫 임무 완수',
  '셔틀 호송 성공',
  '회수차 유인 성공',
  '신호 5개 모두 수집',
  '충돌·재시도 없이 완주',
  '기록 도전 10개 모두 통과',
  '보리와 인사하기',
  '보리와 귀환',
  '모퉁이 7곳 모두 정밀 통과',
  '놀라게 하거나 부르지 않고 복귀',
  '이동 기록 3개 복구',
  '삼성역 승강기에 먼저 전력 공급',
  '막차에 먼저 전력 공급',
  '한 번의 운행으로 두 회선 복구',
  '세 번 모두 정밀 복사 · 무사고 무재시도',
  '조각 7개 이상 모으고 답장 보내기',
  '23초 안에 조각 10개 모두 회수',
  '별에게 두 종류의 답장 보내기',
  '유리홀에서 세 장의 기억을 엽서에 담기',
  '촬영 세 번으로 엽서 완성',
  '세 장 모두 정밀 초점으로 촬영',
  '물시계 정원 발판 세 곳을 켜고 테라스에서 시계 맞추기',
  '충돌과 도로 복귀 없이 게이트 10개를 모두 통과하고 별의 기록 앞서기',
]
const beacon = (z, lane, r = 3.05) => ({ x: center(z) + lane, z, lane, r, a: bearing(z) })
export const trace = [
  beacon(2304, 5.76, 3.25),
  beacon(2070, 13.44),
  beacon(1810, 1.92),
  beacon(1584, 9.6),
  beacon(1390, 5.76),
]
// An open gap spans two lanes. These are power-company scanner curtains, not hard walls.
export const screens = [beacon(981, 3.84, 3.94), beacon(688, 11.52, 3.94), beacon(350, 3.84, 3.94)]
export const lamps = [
  beacon(1020, 9.6, 3.2),
  beacon(722, 1.92, 3.2),
  beacon(440, 9.6, 3.2),
  beacon(205, 5.76, 3.2),
]
export const signalLines = [
  ['control', '이솔아, 219번이 끊겼어. 도하가 뒷자리에서 불빛을 세 번 봤대.'],
  ['byeol', '언니, 나야. 손전등 세 번! 어릴 때 우리 약속 기억나?'],
  ['isol', '세 번이면 여기 있다는 뜻이지. 별아, 창밖에 뭐가 보여?'],
  ['byeol', '선릉역 9번 출구야. 사람들이 손전등을 켜고 있어.'],
  ['control', '정전으로 자동 회수차가 출동했어. 셔틀 배터리를 가져갈 거야.'],
  ['driver', '배터리가 없으면 여기 갇힙니다. 9번 출구 중계기부터 살려 주세요.'],
]
export const endings = {
  escort: [
    ['driver', '역삼역 도착했습니다. 다들 한 분씩, 천천히 내리세요.'],
    ['byeol', '언니, 오늘은 내가 데리러 오기로 했는데 또 반대네.'],
    ['isol', '그럼 집에 가는 길은 네가 앞장서. 손전등, 세 번 잊지 마.'],
  ],
  decoy: [
    ['control', '회수차가 빈 신호를 따라갔어. 219번은 역삼역에 무사히 도착했어.'],
    ['byeol', '언니, 지금 여기 불 켜지는 거 보여?'],
    ['isol', '응, 세 번 다 보였어. 이번엔 내가 네 쪽으로 갈게.'],
  ],
}
export const calibrationTargets = [0.36, 0.71, 0.49, 0.28]
export const gaugePosition = (p) => 1 - Math.abs(1 - (p % 2))
export function newSession() {
  return {
    scans: 0,
    next: 0,
    locks: 0,
    required: 0,
    misses: 0,
    fault: 0,
    impactCount: 0,
    cleanPasses: 0,
    collisions: 0,
    boosts: 0,
    restarts: 0,
    route: null,
    branchTime: 0,
    mark: 0,
    cleared: 0,
    ignored: 0,
    checkpoint: null,
    wait: 0,
    gap: 0,
    escortTime: 0,
    goodTime: 0,
    maxHeat: 0,
    pressureTime: 0,
    nearTime: 0,
    minDistance: 1e4,
    evasions: 0,
    parkBonus: false,
    braking: false,
    coast: false,
    recoveryCount: 0,
  }
}
export function stepCalibration(state, dt) {
  const assist = Math.min(state.misses, 5)
  state.phase += (dt * (0.78 + 0.115 * state.index)) / (1 + assist * 0.16)
  state.cooldown = Math.max(0, state.cooldown - dt)
}
export function calibrationStats(state) {
  const target = calibrationTargets[state.index]
  const tolerance = 0.16 + Math.min(state.misses, 5) * 0.035
  const value = gaugePosition(state.phase)
  return { value, target, tolerance, valid: Math.abs(value - target) <= tolerance }
}
export function narrative(g) {
  const m = g.mission
  if (g.stage === 0) {
    if (m.next < trace.length)
      return ['01 / 03   ·   삼성역', '219번 신호 추적', '파란 고리 통과  ·  ' + m.scans + ' / 5']
    return [
      '01 / 03   ·   선릉역',
      '9번 출구에 정차',
      g.docking ? '자동 진입 중  ·  제동으로 추가 충전' : '오른쪽 차로로 이동 후 제동',
    ]
  }
  if (g.stage === 1) {
    if (!g.walk) return ['02 / 03   ·   선릉역', '차에서 내리기', '보도에 있는 중계기로 이동']
    return [
      '02 / 03   ·   선릉역',
      g.prompt === '조율 시작' ? '중계기 주파수 복구' : '중계기로 이동',
      '수신 ' + m.scans + ' / 5  ·  조율 ' + m.locks + ' / ' + m.required,
    ]
  }
  if (g.stage === 2)
    return [
      '02 / 03   ·   ' + routeNames[m.route],
      g.vehicle.name + '에 탑승',
      m.route === 'decoy' ? '회수차를 역삼역까지 유인하세요' : '버스보다 조금 앞서 달리세요',
    ]
  if (g.stage === 3) {
    if (g.walk) return ['03 / 03   ·   역삼역', '차량에 탑승', '차량으로 돌아가세요']
    if (m.route === 'escort') {
      if (g.z < 74) return ['03 / 03   ·   역삼역', '셔틀 도착 대기', '호송 차량이 도착할 때까지 정차']
      return [
        '03 / 03   ·   셔틀 호송',
        m.gap > 85 ? '감속해 신호 유지' : m.gap < 10 ? '셔틀 앞으로 이동' : '219번을 역삼역으로',
        '앞서기 10~85m  ·  유도등 ' + m.cleared + ' / 4',
      ]
    }
    return [
      '03 / 03   ·   회수차 유인',
      m.mark < screens.length ? '차단선 틈으로 통과' : '역삼역까지 따돌리기',
      m.mark < screens.length ? '연두색 통로  ·  ' + m.cleared + ' / 3' : '포착 게이지가 차기 전에 도착',
    ]
  }
  if (g.stage === 5 && g.pace) return g.pace.words(g)
  if (g.stage === 5)
    return [
      'TIME ATTACK',
      '삼성역 게이트 ' + (g.gate + 1) + ' / ' + gates.length,
      g.time.toFixed(1) + '초  ·  벌점 +' + g.penalties + '초',
    ]
  if (g.guide?.car) return ['도보 안내', '주차한 차로', '전진을 누르세요  ·  방향 전환 시 해제']
  if (g.guide) return ['B1   ·   삼성역', '지상 광장으로', '전진을 누르세요  ·  방향 전환 시 해제']
  if (g.walk && g.prompt === '계단 안내')
    return ['B1   ·   삼성역', '밀레니엄광장', '계단 안내를 누르면 출구를 찾습니다']
  if (g.stage === 4 && g.walk && !g.pin && atGrove(g.x, g.z) && g.gardenRules) return g.gardenRules.words(g)
  if (g.stage === 4 && g.walk && !g.pin && inAtrium(g.x, g.z, 0)) {
    const d = hallSpace(g.x, g.z)[1]
    return [
      '포스코센터   ·   1층',
      '유리홀',
      d < 10
        ? '푸른 수조에 가까이 가 보세요'
        : d < 20
          ? '화면을 위로 끌어 유리 천장을 보세요'
          : '차량 안내를 누르면 출구를 찾습니다',
    ]
  }
  if (g.stage === 4 && g.walk && !g.pin && atSteel(g.x, g.z))
    return [
      '테헤란로   ·   440',
      '포스코센터',
      g.prompt === '탑승' ? '탑승을 눌러 주행을 시작하세요' : '유리홀 정면으로 걸어가 보세요',
    ]
  if (g.stage === 4 && g.walk && !g.pin && inCourt(g.x, g.z)) {
    return [
      '삼성역   ·   3번 출구',
      '글라스타워',
      g.prompt === '탑승' ? '탑승을 눌러 주행을 시작하세요' : '차량 안내를 누르면 돌아갈 길이 보입니다',
    ]
  }
  return [
    'FREE DRIVE',
    g.signalHold && !g.walk
      ? g.signalHold + ' · 신호 대기'
      : g.pin
        ? g.directions?.tip || '경로 계산 중'
        : '자유 주행',
    g.pin ? (g.pin.label || '목적지') + ' 방향' : '지도에서 목적지 설정',
  ]
}
