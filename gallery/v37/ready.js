const get = (id) => document.getElementById(id)
const plan = { protocol: 'h2', plan: 'busy' }
const parts = [
  ['engine', '도형 엔진'],
  ['vehicle', '플레이어 차량'],
  ['city', '삼성역 거리'],
  ['driver', '그래픽 처리부'],
  ['game', '게임 파일'],
]
const clock = (v) => (v / 1000).toFixed(3)
const timer = get('time')
const replay = get('toggle')
let raf, races, limit
const mark = (node, attr, value) => node.setAttribute(attr, value)
function stop() {
  if (raf) cancelAnimationFrame(raf)
  raf = 0
  replay.textContent = '▶ 재생'
}
function draw() {
  const tick = +timer.value
  get('clock').textContent = clock(tick) + '초'
  mark(timer, 'aria-valuetext', get('clock').textContent)
  ;[...get('chart').children].forEach((row, index) => {
    const r = races[index]
    const pct = Math.min(1, tick / r.active)
    row.style.setProperty('--at', pct * 100 + '%')
    row.querySelector('small').textContent =
      pct === 1
        ? '출발'
        : tick < r.fcp
          ? '연결 중'
          : tick < r.engine
            ? '파일 수신'
            : tick < r.vehicle
              ? '차량 준비'
              : tick < r.city
                ? '도시 준비'
                : '화면 준비'
    row.classList.toggle('done', pct === 1)
    row.querySelectorAll('i').forEach((p, i) => p.classList.toggle('lit', tick >= r[parts[i][0]]))
  })
}
function refresh() {
  stop()
  const mode = plan.plan,
    protocol = plan.protocol
  for (const name in plan)
    for (const b of get(name).children) mark(b, 'aria-pressed', plan[name] === b.dataset.key)
  const run = +get('run').value
  races = timingSamples[protocol][mode].map((items) =>
    run ? items[run - 1] : [...items].sort((a, b) => a.active - b.active)[1]
  )
  const [old, current] = races
  get('elapsed').textContent = clock(current.active)
  const diff = old.active - current.active
  get('delta').textContent = diff
    ? '이전 판보다 ' + clock(Math.abs(diff)) + (diff > 0 ? '초 빨랐어요.' : '초 더 걸렸어요.')
    : '두 기록이 같습니다.'
  limit = Math.max(old.active, current.active)
  timer.max = limit
  get('chart').replaceChildren(
    ...races.map((r, i) => {
      const elem = document.createElement('article')
      elem.style.setProperty('--length', (100 * r.active) / limit + '%')
      elem.innerHTML =
        '<div class="title"><b>' +
        (36 + i) +
        '판</b><small></small><span>' +
        clock(r.active) +
        '초</span></div><div class="stage"><div class="rail"><div></div></div></div><div class="tags"></div>'
      const notes = elem.querySelector('.tags')
      for (const [key, label] of parts) {
        const tag = document.createElement('i')
        tag.textContent = label + ' ' + clock(r[key])
        notes.append(tag)
      }
      return elem
    })
  )
  get('condition').textContent =
    'Chrome · 390 × 844 · ' +
    (mode === 'quick' ? '8 Mbps, 지연 60ms' : '1 Mbps, 지연 150ms, CPU 4배 감속') +
    ' · ' +
    current.critical +
    ' KiB · 로컬 서버에서 새로 접속한 ' +
    (run ? run + '번째 기록입니다.' : '3회 중 첫 조작 시각이 가운데인 기록입니다.')
  timer.value = limit
  draw()
}
for (const key in plan)
  for (const b of get(key).children)
    b.onclick = () => {
      plan[key] = b.dataset.key
      refresh()
    }
timer.oninput = () => {
  stop()
  draw()
}
get('run').onchange = refresh
replay.onclick = () => {
  if (raf) return stop()
  if (+timer.value === limit) timer.value = 0
  const zero = performance.now() - Number(timer.value)
  const step = (now) => {
    timer.value = Math.min(limit, Math.floor(now - zero))
    draw()
    if (+timer.value < limit) raf = requestAnimationFrame(step)
    else stop()
  }
  raf = requestAnimationFrame(step)
}
if (location.protocol === 'file:') {
  get('start').href = '../../Nightline.html'
  get('lite').href = '../../Nightline.html?lite=1'
}
refresh()
