import { rescueText, onWheels, rescuePrompt, directionName } from './rescue.js'
import { clamp } from './sim.js'
import { distance } from './driving.js'
const $ = (id) => document.getElementById(id)
const text = (id, msg) => {
  if ($(id).textContent !== msg) $(id).textContent = msg
}
export function instructions(g, touch) {
  const r = g.rescue
  if (onWheels(r)) {
    if (r.offTime > 1.35 || r.offTime < 0) return { code: 'KeyR', msg: touch ? '복귀 버튼' : 'R 복귀' }
    const next = r.next
    if (!next || r.manual) return null
    const dist = next.enter - r.u
    if (dist > 55 || r.locked) return null
    const k = next.direction > 0 ? 'D' : 'A'
    return { code: 'Key' + k, msg: (next.direction > 0 ? '→ ' : '← ') + (touch ? '한 번' : '짧게 ' + k) }
  }
  if (r.phase === 'reunion' || r.phase === 'comfort') return null
  if (
    !g.walk ||
    (r.phase === 'heel' && ((r.waited && !r.called) || rescuePrompt(g) === '같이 탑승')) ||
    (r.phase === 'trail' && distance(g, r.dog) < 2.9)
  )
    return { code: 'KeyE', msg: (touch ? '' : 'E ') + rescuePrompt(g) }
  if (!r.footAssist) return { code: 'KeyE', msg: touch ? '방향 안내' : 'E 방향 안내' }
  return { code: 'KeyW', msg: (touch ? '↑' : 'W') + ' 천천히 걷기' }
}
export function alleyHUD(g, touch) {
  const r = g.stage === 6 ? g.rescue : null
  $('turnPanel').hidden = !r
  const ending = r?.phase === 'reunion'
  document.body.classList.toggle('reunion', !!ending)
  if (!r) return
  const next = r.next
  const driving = onWheels(r)
  $('turnPanel').classList.toggle('onFoot', !driving)
  if (driving) {
    const d = next ? next.enter - r.u : Infinity
    const open = d <= 55 && !r.locked && !r.manual
    text('turnLead', r.leg ? '귀환' : '수색')
    text('turnStatus', r.safe + ' / 7')
    $('turnRange').hidden = !open
    $('turnPanel').classList.toggle('confirmed', r.locked)
    if (open) $('turnNeedle').style.left = clamp(((55 - d) * 100) / 55, 0.5, 99.5) + '%'
    text(
      'turnName',
      r.locked
        ? '방향 입력 완료'
        : next
          ? (next.direction === 1 ? '↱  ' : '↰  ') +
            directionName(next.direction) +
            '  ' +
            Math.max(0, Math.round(d)) +
            ' m'
          : r.leg
            ? '219번 정류장'
            : '달빛 사진관'
    )
  } else {
    text('turnLead', '보리')
    text('turnStatus', r.phase === 'comfort' ? Math.min(100, Math.round((r.hand / 2.45) * 100)) + '%' : '')
    $('turnRange').hidden = true
    text(
      'turnName',
      r.phase === 'trail'
        ? r.hide > 0
          ? '놀랐어요'
          : '발자국 ' + Math.min(3, r.trail) + ' / 3'
        : r.phase === 'comfort'
          ? '냄새를 맡는 중'
          : r.waited && !r.called
            ? '기다리는 중'
            : r.called
              ? '다가오는 중'
              : '함께 걷는 중'
    )
  }
}
export function alleyEnding(g) {
  const r = g.rescue
  $('panel').querySelector('h2').textContent = '마지막 승객'
  text('story', '역삼역 정류장  ·  ' + g.time.toFixed(1) + '초  ·  ' + r.rank + ' 등급')
  text('episodeBest', '보리와 귀환  ' + g.rescueBest.toFixed(1) + '초')
  const msg = r.startles
    ? '보리 놀라서 숨을 때 나도 심장이 멎는 줄 알았어.'
    : r.usedCall
      ? '아까 이름을 부르니까 꼬리부터 움직이던 거 봤어?'
      : '보리가 언니 보폭에 딱 맞춰 걷던 거 봤어?'
  const award = g.newBadges
    .filter((i) => i >= 8)
    .map((i) => ['먼저 내민 손', '마지막 승객', '골목의 달인', '발맞추기'][i - 8])
  $('outcome').innerHTML =
    '<div class="quote"><span class="portrait" data-face="1"></span><div><b>윤별</b><p>' +
    msg +
    '</p></div></div><div class="quote"><span class="portrait" data-face="2"></span><div><b>윤해솔</b><p>알고 보니 내가 길을 잃을까 봐 기다려 준 거 아냐?</p></div></div><div class="quote"><span class="portrait" data-face="3"></span><div><b>박기수</b><p>보리도 집에 갑니다. 오늘 운행은 여기까지예요.</p></div></div><div class="summary">' +
    [
      ['정밀 회전', r.precise + '/7'],
      ['방향 실수', r.misses],
      ['놀람', r.startles],
      ['복귀', g.mission.recoveryCount],
    ]
      .map(([k, v]) => '<span><strong>' + v + '</strong>' + k + '</span>')
      .join('') +
    '</div>' +
    (award.length ? '<div class="reward">새 배지　' + award.join(' · ') + '</div>' : '')
}
