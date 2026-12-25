const get = (id) => document.getElementById(id)
const tracks = [...document.querySelectorAll('article')]
const cursor = get('cursor'),
  canvas = get('plot'),
  play = get('play')
const documents = [
  {
    title: '노란불이 켜진 뒤',
    model: '설호 S  /  스틱 반경 23.5%',
    copy: '역삼역에서 삼성역으로 향합니다. 두 차 모두 가속을 유지합니다. 신호가 바뀔 때 속도와 3차로 정지선에 주목하세요.',
    unit: '속도 (km/h)',
    numbers: [0, 10, 20],
    defaultFrame: 4,
    chapters: ['접근', '노란불', '제동', '정지선', '옆길 진입', '교차로', '대기', '초록불', '출발'],
    captions: [
      '언주로 교차로 직전, 두 차 모두 시속 19km로 접근합니다.',
      '노란불에 맞춰 두 차가 브레이크를 밟습니다.',
      '24판은 정지 직전에 가속을 다시 시작합니다.',
      '25판은 정지선을 넘지 않고 신호를 기다립니다.',
      '옆길 차가 들어오면 24판의 설호와 부딪힙니다.',
      '두 번째 차량과도 부딪힌 24판은 교차로 안에 갇힙니다.',
      '25판은 정지선을 지키고 옆길 차량을 먼저 보냅니다.',
      '신호가 바뀌면 스틱을 놓지 않아도 차가 출발합니다.',
      '25판은 막힘없이 교차로를 빠져나갑니다.',
    ],
  },
  {
    title: '천천히 굽이를 돌 때',
    model: '해태 GT  /  스틱 반경 16%',
    copy: '삼성역에서 출발해 가장 바깥 차로를 따라갑니다. 스틱은 조금만 밀고 있습니다. 차가 느려도 도로의 굽이를 따라가는지 확인해 보세요.',
    unit: '차로 중심에서 벗어난 거리 (m)',
    numbers: [0, 1.5, 3],
    defaultFrame: 2,
    chapters: ['완만한 굽이', '가로 시설물', '차로 이탈', '계속 주행'],
    captions: [
      '24판은 차로가 휘는 구간에서도 원래 방향으로 나아갑니다.',
      '오른쪽으로 밀린 24판이 도로 가장자리 시설물에 다가갑니다.',
      '24판은 시설물에 막혔고 25판은 차로를 따라갑니다.',
      '같은 시간 동안 25판의 해태 GT는 굽이를 지나 앞으로 나아갑니다.',
    ],
  },
]
let mode = 0,
  index = 0,
  cur,
  config,
  still = -1,
  active = false,
  last = 0,
  fraction = 0
const max = () => cur.logs[0].length - 1
const time = (i) => (i * cur.every) / 60
const tick = (i) => cur.start + i * cur.every
const find = (t) => Math.min(max(), Math.max(0, Math.round((t - cur.start) / cur.every)))
const secs = (t) => t.toFixed(1) + '초'
const label = (row) => {
  const [speed, offset, signal, hits, holding] = row
  if (mode) return speed < 0.05 ? '멈춤' : offset > 0.65 ? '차로 이탈 중' : '굽이 통과 중'
  if (hits) return hits + '회 충돌'
  if (holding && speed < 0.18) return '신호 대기'
  if (holding) return '감속 중'
  return signal === 2 ? '빨간불 진행' : signal === 1 ? '교차로 접근' : '주행 중'
}
const color = ['#ff9577', '#d7fc53']
const plot = (refresh = false) => {
  const ctx = canvas.getContext('2d')
  const r = canvas.getBoundingClientRect()
  const d = Math.min(3, window.devicePixelRatio || 1),
    w = r.width,
    h = r.height
  if (refresh || canvas.width !== Math.round(w * d) || canvas.height !== Math.round(h * d)) {
    canvas.width = Math.round(w * d)
    canvas.height = Math.round(h * d)
  }
  ctx.setTransform(d, 0, 0, d, 0, 0)
  ctx.clearRect(0, 0, w, h)
  const x = (i) => 28 + ((w - 37) * i) / max(),
    y = (n) => h - 19 - (n * (h - 32)) / config.numbers[2]
  ctx.textBaseline = 'middle'
  ctx.font = '11px ui, sans-serif'
  ctx.fillStyle = '#a5b3c6'
  for (const number of config.numbers) {
    ctx.fillText(String(number), 2, y(number))
    ctx.fillStyle = '#364457'
    ctx.fillRect(28, y(number), w - 37, 1)
    ctx.fillStyle = '#a5b3c6'
  }
  ctx.textAlign = 'center'
  for (let j = 0; j <= 4; j++) {
    const i = Math.round((max() * j) / 4)
    ctx.fillText(secs(time(i)), Math.min(w - 22, x(i)), h - 7)
  }
  ctx.textAlign = 'left'
  if (!mode) {
    const signal = ['#5edfb1', '#ffce54', '#f56867']
    for (let n = 0; n < max(); n++) {
      ctx.fillStyle = signal[cur.logs[1][n][2]]
      ctx.fillRect(x(n), 1, x(n + 1) - x(n) + 0.5, 4)
    }
  }
  for (let j = 1; j >= 0; j--) {
    const data = cur.logs[j]
    ctx.lineWidth = j ? 2.6 : 1.96
    ctx.strokeStyle = color[j]
    ctx.setLineDash(j ? [] : [5, 4])
    ctx.beginPath()
    data.forEach((row, i) => ctx.lineTo(x(i), y(row[mode])))
    ctx.stroke()
  }
  ctx.setLineDash([])
  ctx.fillStyle = '#f6f7fcbd'
  ctx.fillRect(x(index) - 0.6, 4, 1.3, h - 18)
  for (let j = 0; j < 2; j++) {
    ctx.beginPath()
    ctx.arc(x(index), y(cur.logs[j][index][mode]), 4.3, 0, Math.PI * 2)
    ctx.fillStyle = color[j]
    ctx.fill()
    ctx.strokeStyle = '#10172a'
    ctx.lineWidth = 1.4
    ctx.stroke()
  }
}
function seek(next) {
  index = Math.min(max(), Math.max(0, Math.round(next)))
  cursor.value = index
  const nextStill = cur.frames.reduce(
    (s, r, i) => (Math.abs(r[0] - tick(index)) < Math.abs(cur.frames[s][0] - tick(index)) ? i : s),
    0
  )
  if (nextStill !== still) {
    still = nextStill
    const [mark, key] = cur.frames[still]
    document.querySelector('time').textContent = secs((mark - cur.start) / 60)
    get('scene').textContent = config.captions[still]
    for (const [j, el] of tracks.entries()) {
      const img = el.querySelector('img')
      img.src = 'pace' + (24 + j) + '-' + key + '.jpg'
      img.alt = 24 + j + '판 · ' + config.chapters[still]
    }
    for (const [j, b] of [...get('chapters').children].entries())
      b.setAttribute('aria-pressed', String(j === still))
  }
  for (const [j, el] of tracks.entries()) {
    const r = cur.logs[j][index]
    el.querySelector('output').textContent = mode ? r[1].toFixed(3) + ' m' : r[0].toFixed(1) + ' km/h'
    el.querySelector('b').textContent = label(r)
    el.querySelector('i').style.setProperty(
      '--light',
      mode ? color[j] : ['#5edfb1', '#ffce54', '#f56867'][r[2]]
    )
  }
  const pos = secs(time(index))
  cursor.setAttribute('aria-valuetext', pos)
  get('elapsed').textContent = pos
  plot()
}
function stop() {
  active = false
  play.textContent = index >= max() ? '다시' : '재생'
}
const move = (next) => {
  seek(next)
  stop()
}
function choose(value) {
  mode = value
  config = documents[value]
  cur = runs[value]
  still = -1
  cursor.max = max()
  for (const [j, key] of ['lights', 'slow'].entries())
    get(key).setAttribute('aria-pressed', String(j === mode))
  for (const key of ['model', 'title', 'copy', 'unit']) get(key).textContent = config[key]
  const buttons = config.chapters.map((name, i) => {
    const b = document.createElement('button')
    b.textContent = name
    b.onclick = () => move(find(cur.frames[i][0]))
    return b
  })
  get('chapters').replaceChildren(...buttons)
  move(find(cur.frames[config.defaultFrame][0]))
}
let frame = 0
function animate(now) {
  if (!active) return
  fraction += (Math.min(180, now - last) * 0.06 * Number(get('rate').value)) / cur.every
  last = now
  const n = Math.floor(fraction)
  fraction -= n
  if (n) seek(index + n)
  if (index >= max()) stop()
  else frame = requestAnimationFrame(animate)
}
play.onclick = () => {
  if (active) return stop()
  if (index === max()) seek(0)
  active = true
  play.textContent = '정지'
  fraction = 0
  last = performance.now()
  cancelAnimationFrame(frame)
  frame = requestAnimationFrame(animate)
}
get('lights').onclick = () => choose(0)
get('slow').onclick = () => choose(1)
cursor.oninput = () => move(Number(cursor.value))
canvas.onpointerdown = (e) => {
  const rect = canvas.getBoundingClientRect()
  move(((e.clientX - rect.left - 28) / (rect.width - 37)) * max())
}
document.addEventListener('visibilitychange', () => {
  if (document.hidden) stop()
})
const drive = get('drive')
if (location.protocol !== 'file:')
  drive.href = location.pathname.includes('/showcase/') ? '../../../index.html' : '../../play/'
choose(0)
document.fonts.ready.then(() => plot(true))
window.addEventListener('resize', () => plot(true))
