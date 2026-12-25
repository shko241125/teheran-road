import { paceLink, seconds } from './pace.js'
import css from './pace.css'
const get = (id) => document.getElementById(id)
const write = (el, msg) => {
  if (el.textContent !== msg) el.textContent = msg
}
let opened,
  strip,
  markers,
  lead,
  speaker,
  voice,
  shown = 0
function prepare() {
  if (strip) return
  const style = document.createElement('style')
  style.textContent = css
  document.head.append(style)
  strip = document.createElement('div')
  strip.id = 'paceStrip'
  strip.setAttribute('aria-hidden', 'true')
  markers = Array.from({ length: 10 }, () => strip.appendChild(document.createElement('i')))
  get('mission').append(strip)
  lead = node(get('hud'), 'aside')
  lead.id = 'paceIntro'
  lead.setAttribute('role', 'status')
  const face = node(lead, 'span', 'portrait')
  face.dataset.face = '1'
  const script = node(lead, 'div')
  speaker = node(script, 'b')
  voice = node(script, 'p')
}
export function paceHud(game) {
  if (!game.pace && !strip) return
  const active = game.stage === 5 && game.pace
  if (active && !strip) prepare()
  if (!strip) return
  if (!active) {
    if (opened) {
      opened = null
      strip.hidden = lead.hidden = true
      document.body.classList.remove('pacing')
    }
    return
  }
  if (lead.hidden !== game.moving) lead.hidden = game.moving
  if (active === opened && shown === game.gate) return
  strip.hidden = false
  document.body.classList.add('pacing')
  if (active !== opened) {
    const story = active.rival.kind === 'line',
      guest = active.rival.kind === 'friend'
    lead.querySelector('span').hidden = !story
    write(speaker, story ? '윤별　·　야간 연습' : guest ? '친구의 도전' : '내 최고 기록에 도전')
    write(
      voice,
      story
        ? '언니, 파란 차가 내 기록이야. 삼성역에서 만나!'
        : active.rival.frames
          ? '파란 차와 함께 연두색 문 열 개를 지나세요.'
          : '게이트마다 두 기록의 차이를 알려 드려요.'
    )
  }
  opened = active
  shown = game.gate
  markers.forEach(
    (el, i) =>
      (el.className = i > shown ? '' : i === shown ? 'pending' : active.splits[i].miss ? 'miss' : 'ok')
  )
}
function node(parent, tag, cls, content) {
  const el = document.createElement(tag)
  if (content !== undefined) el.textContent = content
  if (cls) el.className = cls
  parent.append(el)
  return el
}
function action(parent, id, label, press) {
  const button = node(parent, 'button', null, label)
  button.id = id
  button.type = 'button'
  button.onclick = press
  return button
}
const diffLabel = (d) => (d === 0 ? '동점' : seconds(Math.abs(d)) + '초 ' + (d < 0 ? '앞섬' : '뒤짐'))
export function pacePanel(game, mode, { begin, copy, cancelCopy, address, lite }) {
  const pace = game.pace,
    panel = get('panel')
  const ended = !!(pace && game.trialResult && mode === 'end')
  panel.classList.toggle('paceEnd', ended)
  if (!pace) return
  if (mode === 'pause' && game.stage === 5) {
    write(
      get('story'),
      '역삼역에서 삼성역까지 연두색 문 10개를 통과하세요. 놓치면 하나에 5초가 더해집니다. ' +
        (pace.rival.frames
          ? '파란 차는 부딪히지 않는 주행 기록입니다. 기록차 버튼이나 E로 숨길 수 있습니다. '
          : '친구가 보낸 구간 시간을 기준으로 비교합니다. ') +
        '차를 교체하면 새 기록을 시작합니다.'
    )
  }
  if (!ended) return
  get('shareGame').hidden = true
  prepare()
  const rival = pace.rival,
    me = pace.splits.at(-1).total
  const title = rival.kind === 'best' ? '내 최고 기록' : pace.label + '의 기록'
  const record = pace.record && pace.saved
  write(panel.querySelector('h2'), record && pace.prior ? '최고 기록 경신' : '삼성역 도착')
  const message =
    me === rival.total
      ? '같은 시간에 도착했어요'
      : me < rival.total
        ? '조금 빠른 걸? 다음엔 운전도 부탁할게.'
        : game.hits < 10
          ? '문을 놓치지 마. 하나에 오 초야!'
          : game.mission.collisions
            ? '부딪히면 속도가 줄어. 다음엔 먼저 차선을 바꿔 봐.'
            : game.mission.boosts
              ? '한 번 더 달릴까? 가로등 켜지는 길을 따라와.'
              : '길이 비면 번개를 눌러 봐. 나 따라잡을 수 있어!'
  write(
    get('story'),
    rival.kind === 'line'
      ? '윤별　“' + message + '”'
      : title + '과 비교해 보세요. 숫자를 누르면 구간별 차이가 보입니다.'
  )
  const outcome = get('outcome')
  const reward = outcome.querySelector('.reward')
  outcome.replaceChildren()
  const card = node(outcome, 'section', 'paceCard')
  const header = node(card, 'div', 'raceHead')
  const mine = node(header, 'div')
  node(mine, 'span', '', game.vehicle.name + '　·　' + game.hits + ' / 10 성공')
  node(mine, 'b', '', seconds(me) + '초')
  const versus = node(header, 'div')
  node(versus, 'span', '', title + '  ' + seconds(rival.total) + '초')
  node(versus, 'b', me <= rival.total ? 'ahead' : 'behind', diffLabel(me - rival.total))
  const ribbon = node(card, 'div', 'paceGates')
  ribbon.setAttribute('role', 'group')
  ribbon.setAttribute('aria-label', '구간별 기록')
  const line = node(card, 'div', 'paceDetail')
  const show = (i) => {
    const s = pace.splits[i],
      delta = s.total - rival.splits[i].total
    write(
      line,
      i +
        1 +
        '번 ' +
        (s.miss ? '누락 +5초' : '통과') +
        '　' +
        seconds(s.total) +
        '초　·　' +
        diffLabel(delta)
    )
    for (const [k, b] of [...ribbon.children].entries()) b.setAttribute('aria-pressed', String(k === i))
  }
  for (const [i, s] of pace.splits.entries()) {
    const b = node(
      ribbon,
      'button',
      s.miss ? 'failed' : s.total <= rival.splits[i].total ? 'early' : 'late',
      i + 1
    )
    b.setAttribute('aria-label', i + 1 + '번 ' + (s.miss ? '게이트 누락' : '게이트 통과'))
    b.onclick = () => show(i)
  }
  show(9)
  node(
    card,
    'p',
    'paceTotal',
    '주행 ' +
      seconds(me - game.penalties * 60) +
      '초 + 벌점 ' +
      game.penalties +
      '초　·　충돌 ' +
      game.mission.collisions +
      '회'
  )
  if (reward) outcome.append(reward)
  else if (!pace.booked) {
    const need = game.mission.collisions
      ? '충돌 없이 완주하기'
      : game.mission.recoveryCount
        ? '도로 복귀 없이 완주하기'
        : game.hits < 10
          ? '빠진 게이트 채우기'
          : seconds(pace.line.total) + '초 안에 들어오기'
    node(outcome, 'p', 'paceTip', '빛보다 한 발　·　' + need)
  }
  const holder = node(outcome, 'div', 'paceActions')
  const buttons = node(holder, 'div', 'paceAgain')
  action(buttons, 'paceRetry', '다시 달리기', () => begin('again'))
  if (record || pace.prior) action(buttons, 'paceBest', '내 기록과 대결', () => begin('best'))
  if (pace.key) {
    const full = paceLink(address, game, pace.key, lite)
    const small = paceLink(address, game, pace.key.split('~', 1)[0], lite)
    let url = full
    const share = action(holder, 'paceShare', '도전 링크 복사', () => copy(url, share))
    share.setAttribute('aria-live', 'polite')
    if (pace.hasTrail) {
      const label = node(holder, 'label', 'shareTrace')
      const check = node(label, 'input')
      check.type = 'checkbox'
      check.id = 'shareTrace'
      check.checked = true
      node(label, 'span', null, '게임 속 주행 경로 포함')
      const note = node(holder, 'p', 'paceNote', '차와 구간 시간도 함께 보내요.')
      check.onchange = () => {
        cancelCopy()
        url = check.checked ? full : small
        share.textContent = check.checked ? '도전 링크 복사' : '짧은 링크 복사'
        note.textContent = check.checked ? '차와 구간 시간도 함께 보내요.' : '차와 구간 시간만 보내요.'
      }
    } else node(holder, 'p', 'paceNote', '차와 구간 시간만 공유해요.')
  }
  if (pace.record && !pace.saved)
    node(outcome, 'p', 'paceNote', '기기 저장 공간을 쓸 수 없어 이번 기록을 저장하지 못했습니다.')
}
