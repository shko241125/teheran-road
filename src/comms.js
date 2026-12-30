import { mayJump } from './leap.js'
import { guidance } from './coach.js'
import isolPortrait from './isol.jpg'
import portraits from './cast.jpg'
import {
  cast,
  calibrationStats,
  routeNames,
  endings,
  trace,
  lamps,
  badges,
  badgeDetails,
  narrative,
} from './episode.js'

const $ = (id) => document.getElementById(id)
const text = (id, msg) => {
  if ($(id).textContent !== msg) $(id).textContent = msg
}
export function showPortraits() {
  const image = new Image()
  image.fetchPriority = 'low'
  image.decoding = 'async'
  image.src = portraits
  image
    .decode()
    .then(() => {
      document.documentElement.style.setProperty('--cast', 'url("' + portraits + '")')
      document.documentElement.style.setProperty('--isol', 'url("' + isolPortrait + '")')
      document.documentElement.classList.add('portraits')
      performance.mark('portraits')
    })
    .catch(() => {})
}
const wave = $('wave').getContext('2d')
function waveform(value, target) {
  const w = wave.canvas.width,
    h = wave.canvas.height
  wave.clearRect(0, 0, w, h)
  for (let x = 2; x < w; x += 5) {
    const k = x / w
    const y =
      (0.28 + 0.47 * Math.abs(Math.sin(1.7 * x)) + 0.25 * Math.cos(x * 0.36) ** 4) *
      (0.17 + 0.86 * Math.exp(-((k - target) ** 2) * 74) + 0.18 * Math.exp(-((k - value) ** 2) * 125))
    wave.fillStyle = Math.abs(k - target) < 0.07 ? '#a4f6ff' : '#72a8d0'
    wave.fillRect(x, (h * (1 - y)) / 2, 2, h * y)
  }
}
function drawInteraction(g) {
  const state = g.interaction
  const choice = state?.kind === 'choice'
  const overlay = $('storyOverlay')
  const visible = !!state
  if (overlay.hidden === visible) {
    overlay.hidden = !visible
    $('hud').inert = visible
    document.body.classList.toggle('engaged', visible)
  }
  if (!state) return
  $('choice').hidden = !choice
  $('tuning').hidden = choice
  if (choice) {
    text('systemLabel', '수신 완료  /  경로 선택')
    return
  }
  text('systemLabel', '선릉역 9번 출구')
  const m = g.mission
  const { value, target, tolerance, valid } = calibrationStats(state)
  text('requirement', '신호 ' + m.scans + '개 수집  ·  남은 조율 ' + (m.required - m.locks) + '회')
  $('band').style.left = Math.max(0, target - tolerance) * 100 + '%'
  $('band').style.right = Math.max(0, 1 - target - tolerance) * 100 + '%'
  $('needle').style.left = value * 100 + '%'
  $('tuner').classList.toggle('aligned', valid)
  $('tuner').classList.toggle('failed', !!(state.error && state.cooldown > 0))
  text('mhz', (88 + value * 20).toFixed(1) + ' MHz')
  text('lockCount', m.locks + ' / ' + m.required + ' 수신')
  text(
    'tuneHelp',
    state.error && state.cooldown > 0
      ? '조금 빗나갔어요. 다음 신호는 천천히 움직입니다.'
      : '흰 선이 파란 구간에 들어올 때 누르세요.'
  )
  waveform(value, target)
}
let lastTip = null
function coach(g, touch) {
  const tip = guidance(g, touch)
  if (tip?.code !== lastTip) {
    if (lastTip) document.querySelector('[data-key=' + lastTip + ']')?.classList.remove('suggest')
    if (tip?.code) document.querySelector('[data-key=' + tip.code + ']')?.classList.add('suggest')
    $('stick').dataset.cue = tip?.code || ''
    lastTip = tip?.code
  }
  const paper = g.stage === 8 && g.paper
  $('paperHUD').hidden = !paper
  document.body.classList.toggle('paperRun', !!paper)
  if (paper) {
    const p = paper,
      options = $('paperChoices'),
      gate = g.stories.paperRoute[p.index],
      chain = $('paperChain')
    if (!chain.childElementCount)
      for (const item of g.stories.paperRoute) chain.appendChild(document.createElement('i'))
    for (let i = 0; i < g.stories.paperRoute.length; i++) {
      const status = i < p.index ? (p.mask & (1 << i) ? 'good' : 'lost') : i === p.index ? 'now' : ''
      if (chain.children[i].className !== status) chain.children[i].className = status
    }
    options.hidden = p.phase !== 'choice'
    if (!options.hidden) {
      for (const [i, button] of [...options.children].entries()) {
        const active = p.choice === (i ? 1 : -1)
        button.classList.toggle('selected', active)
        if (button.getAttribute('aria-pressed') !== String(active))
          button.setAttribute('aria-pressed', String(active))
      }
    }
    $('paperHUD').dataset.tone = tip?.urgency ? 'jump' : ''
    text('paperHint', tip?.msg || (p.phase === 'sent' ? '별에게 날아가는 중' : '편지 열기'))
    const distance = gate ? Math.max(0, Math.ceil(gate.x - g.x)) : 0
    const plan =
      p.phase === 'ready'
        ? touch
          ? '← → 이동  ·  감속 버튼으로 천천히'
          : 'A D 이동   ·   S 감속   ·   Shift 도약'
        : p.phase === 'miss'
          ? '감속하면 타이밍이 더 여유로워요'
          : p.phase === 'choice'
            ? touch
              ? '답장을 고른 후 보내기'
              : 'A 또는 D로 고른 후 E'
            : p.phase === 'sent'
              ? touch
                ? '버튼으로 건너뛰기'
                : 'E로 건너뛰기'
              : p.blink > 0
                ? p.message
                : gate
                  ? (gate.jump ? '도약선' : '비행기') + '까지  ' + distance + ' m'
                  : '결승선까지 직진'
    text('paperCue', plan)
  }
  $('coach').hidden = !tip
  if (tip) {
    text('coach', tip.msg)
    $('coach').classList.toggle('urgent', !!tip.urgency)
  }
}
export function episodeHUD(g, motion, touch) {
  drawInteraction(g)
  g.stories?.alleyHUD(g, touch)
  g.stories?.echoHUD(g)
  coach(g, touch)
  const m = g.mission,
    r = g.radio
  $('radio').hidden = !r
  if (r) {
    const who = cast[r.who]
    const portrait = $('speakerPic')
    portrait.dataset.face = who.tile
    portrait.classList.toggle('signal', r.who === 'byeol' && r.line.includes('손전등 세 번'))
    text('speakerName', who.name)
    text('speakerRole', who.role)
    text('line', r.line)
  }
  const [chapter, goal, sub] =
    g.stage === 9
      ? g.summer.words
      : g.stage === 8
        ? g.stories.paperText(g)
        : g.stage === 7
          ? g.stories.echoText(g)
          : g.stage === 6
            ? g.stories.rescueText(g)
            : narrative(g)
  text('chapter', chapter)
  text('goal', goal)
  text('sub', sub)
  const showPower = !g.walk && g.stage !== 1 && (g.stage !== 6 || (g.rescue.leg && !g.rescue.next))
  $('pulse').hidden = !showPower
  const jump = mayJump(g)
  $('turbo').hidden = !(showPower || jump)
  $('turbo').setAttribute('aria-label', jump ? '도약' : '부스트')
  $('leapHelp').hidden = !jump
  $('pulse').querySelector('i').style.width = g.charge + '%'
  $('pulse').querySelector('b').textContent = Math.floor(g.charge / 40)
  $('pulse').classList.toggle('empty', g.charge < 40)
  $('turbo').classList.toggle('empty', jump ? !!g.jump : g.charge < 40)
  $('chargeFX').style.opacity = motion && g.boostTime > 0 ? Math.min(1, g.boostTime * 2) : 0
  const hit = motion && g.hit > 0 ? g.hit * 1.8 : 0
  $('impactFX').style.opacity = Math.max(hit, g.heat > 0.65 ? g.heat * 0.44 : 0)
  const type = g.flash?.type
  const message =
    g.stage === 5 && g.pace && type === 'miss'
      ? '게이트 누락  +5초'
      : g.stage === 7 && g.echo.flash > 0
        ? g.echo.message
        : type === 'perfect'
          ? '정밀 회전  ' + g.rescue?.precise + ' / 7'
          : type === 'corner'
            ? '모퉁이 통과'
            : type === 'buddy'
              ? '보리 탑승'
              : type === 'paw'
                ? '발자국 발견'
                : type === 'pickup'
                  ? '신호 수신  +22'
                  : type === 'clear'
                    ? g.stage === 5
                      ? '통과  +18'
                      : '통과  +20'
                    : type === 'lost'
                      ? '수신 실패  ·  다음 신호를 따라가세요'
                      : type === 'break'
                        ? '추격 거리 확보'
                        : type === 'checkpoint'
                          ? '언주로  ·  복귀 지점 저장'
                          : g.comboTime > 0 && g.combo
                            ? '근접 추월  ×' + g.combo
                            : ''
  $('streak').hidden = !message
  if (message) text('streak', message)
  $('danger').hidden = !g.chaser && !g.bus
  if (g.chaser || g.bus) {
    $('danger').classList.toggle('guard', !!g.bus)
    $('danger').classList.toggle('hot', g.heat > 0.53)
    text(
      'threat',
      g.bus ? (m.gap > 89 ? '신호 약화' : m.gap < 5 ? '셔틀 추월 필요' : '셔틀 연결') : '회수차 추격'
    )
    text('gap', Math.abs(m.gap).toFixed(0) + ' m')
    $('danger').querySelector('i').style.width = (g.bus ? 1 - g.heat : g.heat) * 100 + '%'
  }
  $('target').classList.toggle('aqua', trace.includes(g.objective))
}
export function updatePanel(g, mode) {
  const isEnd = mode === 'end',
    m = g.mission
  const narrativeEnd = isEnd && !g.trialResult && !!m.route
  $('panel').classList.toggle('ending', isEnd)
  $('panel').classList.toggle('badge-panel', mode === 'badges')
  $('outcome').hidden = !isEnd
  $('replayOptions').hidden = !narrativeEnd
  $('awards').hidden = mode !== 'badges'
  $('guide').hidden = isEnd || mode === 'badges'
  const bests = []
  for (let [k, n] of Object.entries(routeNames))
    if (g.bests[k])
      bests.push(n + ' ' + g.bests[k].toFixed(1) + '초' + (g.ratings[k] ? ' · ' + g.ratings[k] + '점' : ''))
  if (g.echoScore)
    bests.push(
      '유령 주파수 ' + g.echoScore + '점' + (g.echoBest ? ' · ' + g.echoBest.toFixed(1) + '초' : '')
    )
  if (g.summerBest) bests.push('유리 속의 여름 ' + g.summerBest + '점')
  if (g.paperBest) bests.push('별의 답장 ' + g.paperBest + '점')
  if (g.record) bests.push('기록 도전 ' + g.record.toFixed(1) + '초')
  text('episodeBest', bests.join('   /   '))
  if (mode === 'badges') {
    text('story', '획득한 배지와 달성 조건')
    $('awards').innerHTML = badges
      .map(
        (name, i) =>
          '<div class="' +
          (g.earned & (1 << i) ? 'won' : '') +
          '"><svg><use href="#trophy"/></svg><b>' +
          name +
          '</b><small>' +
          badgeDetails[i] +
          '</small></div>'
      )
      .join('')
    return
  }
  if (!isEnd) return
  if (g.rescue?.phase === 'done') {
    g.stories.alleyEnding(g)
    return
  }
  const showScore = (items) =>
    '<div class="summary">' +
    items.map(([a, b]) => '<span><strong>' + b + '</strong>' + a + '</span>').join('') +
    '</div>'
  const awards = g.newBadges.length
    ? '<div class="reward">새 배지　' + g.newBadges.map((i) => badges[i]).join(' · ') + '</div>'
    : ''
  if (g.paper?.phase === 'done') {
    const p = g.paper
    $('panel').querySelector('h2').textContent = p.choice < 0 ? '집으로 가는 두 사람' : '한 바퀴만 더'
    text(
      'story',
      p.choice < 0
        ? '두 사람의 종이비행기가 나란히 광장에 내려앉았다. 오늘 저녁은 별이 만든 계란말이다.'
        : '별이가 지도를 반으로 접었다. “다음 모퉁이에서 왼쪽이야.” 차창에 두 사람의 웃는 얼굴이 겹쳤다.'
    )
    $('outcome').innerHTML =
      showScore([
        ['회수', p.hits + '/10'],
        ['최장 연속', p.combo + '개'],
        ['달리기', g.time.toFixed(1) + '초'],
        ['점수', p.score],
      ]) + awards
    return
  }
  if (g.echo?.phase === 'done') return g.stories.echoEnding(g, awards, showScore)
  if (narrativeEnd) {
    $('panel').querySelector('h2').textContent = m.route === 'decoy' ? '미끼 작전 성공' : '219번 도착'
    text(
      'story',
      (g.replayOnly ? '후반 재도전  ·  ' : '') +
        routeNames[m.route] +
        '  ·  역삼역  ·  ' +
        g.time.toFixed(1) +
        '초'
    )
    const quote = endings[m.route]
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
    const stats = showScore([
      g.replayOnly ? ['부스트', m.boosts] : ['신호 수신', m.scans + '/5'],
      [
        g.bus || m.route === 'escort' ? '유도등' : '차단선',
        m.cleared + (m.route === 'escort' ? '/4' : '/3'),
      ],
      ['충돌', m.collisions + '회'],
      ['재도전', m.restarts],
    ])
    const grade = g.evaluation
    const evaluation = grade
      ? '<div class="result-grade"><b>' +
        grade.rank +
        '</b><div><strong>운전 평가　' +
        grade.total +
        '점</strong><p>' +
        grade.hint +
        '</p></div></div>'
      : ''
    $('outcome').innerHTML = quote + evaluation + stats + awards
    text('other', m.route === 'escort' ? '유인 경로로 도전' : '호송 경로로 도전')
  } else
    $('outcome').innerHTML =
      showScore([
        ['통과', g.hits + '/10'],
        ['주행', g.time.toFixed(1) + '초'],
        ['벌점', '+' + g.penalties + '초'],
      ]) + awards
}
