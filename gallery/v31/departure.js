const by = (id) => document.getElementById(id)
const { protocol, pathname } = location
const base =
  protocol === 'file:'
    ? '../../Nightline.html'
    : pathname.includes('/showcase/')
      ? '../../../'
      : '../../play/'
const seek = by('cursor')
const seconds = (ms) => (ms / 1000).toFixed(3) + '초'
const groups = Object.fromEntries(
  ['trial', 'mode', 'network'].map((k) => [k, [...by(k).querySelectorAll('button')]])
)
const steps = [
  ['download', '장비 수신', '#97d8fb'],
  ['display', '도보 화면', '#ccff58'],
]
let metrics
const launch = [
  ['download', '파일 수신', '#97d8fb'],
  ['body', '차량 조립', '#ffab84'],
  ['assembly', '도시 준비', '#c2b1ed'],
  ['display', '첫 화면', '#ccff58'],
]
const make = (parent, tag, label) => {
  const element = document.createElement(tag)
  if (label != null) element.textContent = label
  parent.append(element)
  return element
}
let mode = 'ride',
  connection = 'slow',
  sample = 0,
  both,
  ceiling,
  frame
function halt() {
  cancelAnimationFrame(frame)
  frame = 0
  by('toggle').textContent = '▶ 재생'
}
function paint() {
  const t = +seek.value
  by('timer').textContent = seconds(t)
  seek.setAttribute('aria-valuetext', seconds(t))
  for (const [index, panel] of [...by('panels').children].entries()) {
    const item = both[index]
    panel.style.setProperty('--at', (t / ceiling) * 100 + '%')
    panel.classList.toggle('ready', t >= item.active)
    const labels = metrics
      .filter(([key]) => item[key][0] <= t && item[key][1] > t)
      .map((v) => v[1].split(' ')[0])
    panel.querySelector('.title span').textContent =
      t >= item.active ? '조작 가능' : labels.length ? labels.join(' · ') : '준비'
  }
}
by('toggle').onclick = () => {
  if (frame) return halt()
  if (+seek.value >= ceiling) seek.value = 0
  const begin = performance.now() - Number(seek.value)
  const update = (now) => {
    seek.value = Math.max(0, Math.round(now - begin))
    paint()
    if (+seek.value < ceiling) frame = requestAnimationFrame(update)
    else halt()
  }
  by('toggle').textContent = 'Ⅱ 정지'
  frame = requestAnimationFrame(update)
}
seek.oninput = () => {
  halt()
  paint()
}
function show() {
  halt()
  const photo = mode === 'photo'
  const board = mode === 'board'
  metrics = board ? steps : launch
  by('until').textContent = board ? '하차까지' : photo ? '촬영까지' : '출발까지'
  if (mode !== 'ride' && connection === 'lite') connection = 'slow'
  const key = board
    ? connection === 'slow'
      ? 'board'
      : 'fastBoard'
    : photo
      ? connection === 'slow'
        ? 'photo'
        : 'fastPhoto'
      : connection === 'slow'
        ? 'ride'
        : connection
  const data = departures[key]
  both = data.map(({ trials, middle }) => trials[sample ? sample - 1 : middle])
  ceiling = Math.max(...both.map((r) => r.active))
  seek.max = ceiling
  seek.value = ceiling
  by('play').href = base + (photo ? '?mission=summer' : key === 'lite' ? '?lite=1' : '')
  by('play').textContent = photo ? '사진 찍기 ↗' : '직접 운전 ↗'
  by('cover').src = board ? 'boarding31-step.jpg' : photo ? 'queue31-new-summer.jpg' : 'launch31-drive.jpg'
  by('cover').alt = board
    ? '운전석에서 내린 해솔'
    : photo
      ? '유리홀에서 종이배를 찾는 해솔'
      : '삼성역 앞 해태 GT'
  const gap = both[0].active - both[1].active
  by('departure').textContent = seconds(both[1].active)
  by('result').textContent = gap
    ? '30판보다 ' + seconds(Math.abs(gap)) + (gap > 0 ? ' 빠릅니다.' : ' 더 걸렸습니다.')
    : '두 판의 출발 시간이 같습니다.'
  by('setting').textContent =
    '390 × 844　·　' + (connection === 'quick' ? '60ms　·　CPU 기본' : '150ms　·　CPU 4배 감속')
  by('reason').textContent = board
    ? '첫 화면에서 바로 하차하면'
    : photo
      ? '수조에 먼저 도착한 해솔'
      : '지도를 받는 사이에'
  const now = both[1]
  const overlap = board
    ? 0
    : Math.max(0, Math.min(now.body[1], now.download[1]) - Math.max(now.body[0], now.download[0]))
  by('measure').textContent = board
    ? '이 기록에서는 게임을 열고 ' +
      seconds(now.fromLaunch) +
      ' 뒤 해솔이 차 옆에 섰습니다. 위의 하차 시계는 버튼을 누른 순간부터 잽니다.'
    : photo
      ? '촬영에 필요한 유리홀은 먼저 준비됩니다. 선릉과 역삼의 건물을 받는 동안에도 첫 사진을 찍을 수 있습니다.'
      : overlap
        ? '저장해 둔 자동차를 조립하는 시간 중 ' +
          seconds(overlap) +
          '가 파일 수신과 겹칩니다. 계기판에는 길이 준비되는 대로 지도를 그립니다.'
        : '이번에는 파일이 먼저 도착했습니다. 같은 차를 두 번 만들지 않도록 도착한 순서대로 조립합니다.'
  for (const [k, buttons] of Object.entries(groups))
    buttons.forEach((b, i) => {
      const v = b.dataset.pick
      b.hidden = mode !== 'ride' && v === 'lite'
      b.setAttribute(
        'aria-pressed',
        String(k === 'trial' ? i === sample : v === (k === 'mode' ? mode : connection))
      )
    })
  by('panels').replaceChildren()
  by('samples').replaceChildren()
  for (const [index, item] of both.entries()) {
    const version = index === 0 ? '30판' : '31판'
    const panel = make(by('panels'), 'section')
    panel.className = 'track'
    const h = make(panel, 'div')
    h.className = 'title'
    const title = make(h, 'div', version)
    make(title, 'span')
    make(h, 'strong', seconds(item.active))
    const stops = make(panel, 'div')
    stops.className = 'stops'
    for (const [name, label, color] of metrics) {
      const [start, finish] = item[name]
      const caption = make(stops, 'span', label)
      caption.className = 'key'
      const lane = make(stops, 'div')
      lane.className = 'lane'
      const bar = make(lane, 'i')
      bar.style.setProperty('--bar', color)
      bar.style.left = (start / ceiling) * 100 + '%'
      bar.style.width = ((finish - start) / ceiling) * 100 + '%'
      lane.setAttribute('role', 'img')
      lane.title = label + '　' + seconds(start) + ' ~ ' + seconds(finish)
      lane.setAttribute('aria-label', lane.title)
    }
    const row = make(by('samples'), 'tr')
    make(row, 'th', version)
    for (const [i, trial] of data[index].trials.entries()) {
      make(row, 'td', seconds(trial.active)).classList.toggle('median', i === data[index].middle)
    }
  }
  paint()
}
for (const [key, buttons] of Object.entries(groups))
  buttons.forEach((b, i) => {
    b.onclick = () => {
      if (key === 'trial') sample = i
      if (key === 'mode') mode = b.dataset.pick
      if (key === 'network') connection = b.dataset.pick
      show()
    }
  })
document.addEventListener('visibilitychange', () => {
  if (document.hidden) halt()
})
show()
