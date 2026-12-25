import {
  links,
  carrierLane,
  destination,
  otherWay,
  forkChoice,
  forkZ,
  bonusZ,
  endZ,
  gapTo,
  track,
  receiverLane,
} from './echo.js'
import { center } from './world.js'
export function handoff(g) {
  const e = g.echo
  switch (e.phase) {
    case 'seek':
    case 'ready':
      return track(e, e.truck.z + e.truck.v * 0.44)
    case 'pass':
      return carrierLane + links[e.index].side * 3.84
    case 'return':
      return e.returnLane
    case 'bonus':
      return destination[otherWay(e.primary)].lane
    default:
      return 0
  }
}
export function echoCoach(g, touch) {
  const e = g.echo
  if (e.off > 0.92) return { code: 'KeyR', msg: touch ? '복귀 버튼' : 'R 복귀' }
  if (g.s[3] < 4.2) return { code: 'KeyW', msg: touch ? '↑ 누르기' : 'W 가속' }
  if (e.phase === 'ready') return { code: 'KeyE', msg: touch ? '접속 누르기' : 'E 접속', urgency: true }
  const lane = handoff(g)
  const current = g.steeringAssist && g.lane !== null ? -g.lane : center(g.z) - g.x
  if (lane && Math.abs(lane - current) > 1.93) {
    const right = lane > current
    return {
      code: right ? 'KeyD' : 'KeyA',
      msg: (right ? '→ ' : '← ') + (touch ? '한 번' : '짧게 ' + (right ? 'D' : 'A')),
      urgency: e.phase === 'pass' || e.phase === 'bonus',
    }
  }
  if (!g.steeringAssist && e.phase === 'seek' && gapTo(g) < 44 && g.s[3] > e.truck.v + 3)
    return { code: 'Space', msg: '간격 유지 · 제동' }
  return null
}
export function echoText(g) {
  const e = g.echo,
    n = e.index
  const name = '03   /   유령 주파수'
  const chapter = name + '   ·   ' + n + ' / 3'
  const lane = center(g.z) - g.x
  if (e.phase === 'seek') {
    const gap = Math.round(gapTo(g))
    const wait = g.z < links[n].open && gap <= 56
    return [
      chapter,
      Math.abs(lane - receiverLane(e)) > 1.86
        ? '발신차 뒤로 이동'
        : gap > 51
          ? '발신차 따라잡기'
          : wait
            ? '속도 유지'
            : '신호 수신 중',
      wait
        ? '수신 구간까지  ' + Math.ceil(links[n].open - g.z) + ' m'
        : '간격  ' + gap + ' m  ·  목표 12~51 m',
    ]
  }
  if (e.phase === 'ready') return [chapter, '접속 버튼 누르기', '수신 완료  ·  추월 준비']
  if (e.phase === 'pass')
    return [
      chapter,
      (links[n].side < 0 ? '왼쪽' : '오른쪽') + ' 차로로 추월',
      '기록 복사  ·  ' + Math.max(0, 7.5 - e.readTime).toFixed(1) + '초 남음',
    ]
  if (e.phase === 'return') return [chapter, '발신차 보내기', '옆 차로에서 가속 유지']
  if (e.phase === 'route')
    return [
      name,
      '먼저 불을 켤 곳 선택',
      '현재  ' + destination[forkChoice(g)].name + '  ·  ' + Math.max(0, Math.round(forkZ - g.z)) + ' m',
    ]
  if (e.phase === 'bonus')
    return [
      name,
      destination[otherWay(e.primary)].name + '도 켜기',
      '반대편 통과  ·  ' + Math.max(0, Math.round(bonusZ - g.z)) + ' m',
    ]
  return [
    name,
    '삼성역 진입',
    e.both ? '두 회선 복구 완료' : '남은 거리  ' + Math.max(0, Math.round(endZ - g.z)) + ' m',
  ]
}
