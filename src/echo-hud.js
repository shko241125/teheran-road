import { forkChoice, otherWay, destination, links, carrierLane, receiverLane } from './echo.js'
import { cast } from './episode.js'
const $ = (id) => document.getElementById(id)
const label = (id, v) => {
  if ($(id).textContent !== v) $(id).textContent = v
}
export function echoHUD(g) {
  const e = g.echo,
    visible = g.stage === 7
  $('echoHUD').hidden = !visible
  document.body.classList.toggle('chase-radio', visible)
  if (!visible) return
  const state = e.phase
  const ready = state === 'ready',
    pass = state === 'pass',
    fork = state === 'route',
    bonus = state === 'bonus'
  const side = fork ? forkChoice(g) : bonus ? otherWay(e.primary) : null
  const leg = links[e.index]
  const weaving = state === 'seek' && Math.abs(receiverLane(e) - carrierLane) > 2.15
  const m = ready
    ? '접속 가능'
    : pass
      ? leg.side === -1
        ? '← 왼쪽 추월'
        : '오른쪽 추월 →'
      : state === 'return'
        ? '옆 차로 유지'
        : state === 'seek'
          ? weaving
            ? '밀착 수신'
            : e.cached
              ? '수신 가속'
              : '신호 수신'
          : state === 'home'
            ? '전력 연결'
            : ''
  $('echoHUD').dataset.tone = side || (ready || pass ? 'active' : state)
  label('echoLabel', m)
  $('echoLabel').hidden = !!side
  $('echoValue').hidden = !!side
  $('echoOptions').hidden = !side
  if (side) {
    $('echoStation').classList.toggle('marked', side === 'station')
    $('echoShuttle').classList.toggle('marked', side === 'shuttle')
  }
  const p = pass
    ? 1 - e.readTime / 7.5
    : weaving
      ? Math.min(1, e.tracking / 1.325)
      : ready
        ? 1
        : e.cached || e.hold
  $('echoProgress').hidden = !!side || state === 'return' || state === 'home'
  $('echoFill').style.width = 100 * p + '%'
  label(
    'echoValue',
    pass
      ? (7.5 - e.readTime).toFixed(1) + '초'
      : state === 'home'
        ? e.both
          ? '2 / 2'
          : '1 / 2'
        : state === 'return'
          ? '07'
          : Math.round(p * 100) + '%'
  )
  for (let i = 0; i < 3; i++) $('packets').children[i].classList.toggle('read', i < e.index)
}
export function echoEnding(g, awards, showScore) {
  const e = g.echo
  const first = e.primary === 'station'
  $('panel').querySelector('h2').textContent = e.both
    ? '두 갈래 빛'
    : first
      ? '한 층의 불빛'
      : '막차는 간다'
  label(
    'story',
    '유령 주파수  ·  ' +
      destination[e.primary].name +
      ' 우선  ·  ' +
      g.time.toFixed(1) +
      '초' +
      (e.continued ? '  ·  이어하기' : '')
  )
  const voices = first
    ? [
        ['byeol', '언니, 승강기 문 열렸어. 유아차랑 같이 내려갈게.'],
        [
          'driver',
          e.both
            ? '막차도 들어왔습니다. 지하에서 올라오는 분들까지 기다릴게요.'
            : '막차는 조금 더 걸리겠네요. 제가 여기서 손님들 모아 놓을게요.',
        ],
      ]
    : [
        ['driver', '안내판에 다시 219번이 뜹니다. 이번엔 진짜 막차예요.'],
        [
          'byeol',
          e.both
            ? '언니, 승강기까지 켜졌어. 다 같이 탈 수 있겠다.'
            : '승강기는 아직이야. 난 여기서 다음 복구반을 기다릴게.',
        ],
      ]
  const quote = voices
    .map(
      ([who, line]) =>
        '<div class="quote"><span class="portrait" data-face="' +
        cast[who].tile +
        '"></span><div><b>' +
        cast[who].name +
        '</b><p>' +
        line +
        '</p></div></div>'
    )
    .join('')
  const advice = e.both
    ? '반복 호출이 멈췄고 두 회선이 모두 살아났습니다.'
    : e.perfect >= 2
      ? '첫 번째 전력선을 지나면 반대쪽 차로로 건너가세요.'
      : '접속 후 바로 방향을 바꿔 정밀 복사 두 번을 노리세요.'
  const rank =
    '<div class="result-grade"><b>' +
    e.rating.rank +
    '</b><div><strong>복구 평가　' +
    e.rating.total +
    '점</strong><p>' +
    advice +
    '</p></div></div>'
  const stats = showScore([
    ['정밀 복사', e.perfect + '/3'],
    ['복구 회선', e.both ? '2/2' : '1/2'],
    ['충돌', g.mission.collisions],
    ['다시 수신', e.faults + e.retries],
  ])
  $('outcome').innerHTML = quote + rank + stats + awards
}
