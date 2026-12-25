const by = (id) => document.getElementById(id)
const poster = by('poster'),
  download = by('download'),
  manual = by('manual'),
  copy = by('copy')
const play = by('play'),
  zoom = by('zoom'),
  large = by('large'),
  lite = by('lite')
const file = location.protocol === 'file:'
if (file) {
  // Cross-file downloads can navigate the current tab in local archives.
  download.removeAttribute('download')
  download.lastChild.nodeValue = '원본 열기'
  download.target = '_blank'
  download.rel = 'noopener'
  download.title = '새 탭에서 사진을 열어 저장합니다'
}
const base = file ? new URL('../../Nightline.html', location.href).href : play.href
const publicBase = 'https://shko241125.github.io/teheran-road/play/'
const query = new URLSearchParams(location.search)
const paints = rides.map(() => 0)
let selected = Math.max(
  0,
  rides.findIndex((r) => r.id === query.get('ride'))
)
if (/^[0-4]$/.test(query.get('paint'))) paints[selected] = Number(query.get('paint'))
let sky = query.get('weather') === 'shower' ? 'shower' : 'sunset'
lite.checked = query.get('lite') === '1'
const note = '저장 기록은 각자의 브라우저에 남습니다.'
let revision = 0,
  address,
  timer
const press = (b, state) => b.setAttribute('aria-pressed', String(state))
const shadeButtons = rides[0].colors.map((_, i) => {
  const color = document.createElement('button')
  color.onclick = () => {
    paints[selected] = i
    draw()
  }
  by('paints').append(color)
  return color
})
for (const [i, b] of [...by('cars').children].entries()) {
  b.textContent = rides[i].name
  b.onclick = () => {
    selected = i
    draw()
  }
}
for (const b of by('sky').children)
  b.onclick = () => {
    sky = b.dataset.sky
    draw()
  }
lite.onchange = draw
async function draw() {
  const rev = ++revision,
    car = rides[selected],
    paint = paints[selected],
    label = car.colors[paint][0]
  clearTimeout(timer)
  manual.hidden = true
  by('status').textContent = note
  copy.querySelector('span').textContent = '링크 복사'
  for (const [i, b] of [...by('cars').children].entries()) press(b, i === selected)
  for (const b of by('sky').children) press(b, b.dataset.sky === sky)
  shadeButtons.forEach((b, i) => {
    const [name, hex] = car.colors[i]
    b.setAttribute('aria-label', name)
    b.title = name
    b.style.setProperty('--color', hex)
    press(b, i === paint)
  })
  by('paintLabel').textContent = label
  by('bio').textContent = car.summary
  const simple = lite.checked,
    number = (selected * 10 + paint * 2 + Number(sky === 'shower')) * 2 + Number(simple) + 1
  const tag = car.id + '-' + sky + '-' + paint + (simple ? '-lite' : '')
  const params = '?ride=' + car.id + '&paint=' + paint + '&weather=' + sky + (simple ? '&lite=1' : '')
  const path = 'passes/' + tag + '.jpg'
  by('serial').textContent = String(number).padStart(2, '0') + ' / 60'
  play.href = base + params
  const duel = by('duel')
  if (duel) duel.href = base + params + '&mission=pace'
  manual.value = address = publicBase + params
  // The link is usable even while a new photo is on the way. Never
  // allow a previous QR to be saved under a newly selected combination.
  large.setAttribute('aria-busy', 'true')
  large.disabled = true
  delete large.dataset.retry
  large.setAttribute('aria-label', '초대장 크게 보기')
  large.setAttribute('aria-haspopup', 'dialog')
  download.setAttribute('aria-disabled', 'true')
  download.removeAttribute('href')
  const next = new Image()
  next.src = path
  try {
    await next.decode()
    if (revision !== rev) return
    poster.alt =
      car.name +
      ' · ' +
      label +
      ' · ' +
      (sky === 'shower' ? '소나기' : '노을') +
      ' · ' +
      (simple ? '저사양 모드' : '기본 모드')
    poster.src = path
    poster.style.visibility = ''
    download.href = path
    if (!file) download.download = 'nightline-' + tag + '.jpg'
    large.disabled = false
    download.setAttribute('aria-disabled', 'false')
  } catch {
    if (revision !== rev) return
    poster.style.visibility = 'hidden'
    large.dataset.retry = ''
    large.setAttribute('aria-label', '초대장 다시 받기')
    large.removeAttribute('aria-haspopup')
    large.disabled = false
    by('status').textContent = '초대장 사진을 받지 못했습니다. 링크는 복사할 수 있습니다.'
  } finally {
    if (revision === rev) large.removeAttribute('aria-busy')
  }
}
copy.onclick = async () => {
  const request = revision
  try {
    await navigator.clipboard.writeText(address)
    if (request !== revision) return
    manual.hidden = true
    copy.querySelector('span').textContent = '복사 완료'
    by('status').textContent = '선택한 차와 날씨로 시작하는 링크를 복사했습니다.'
    clearTimeout(timer)
    timer = setTimeout(() => {
      by('status').textContent = note
      copy.querySelector('span').textContent = '링크 복사'
    }, 2800)
  } catch {
    if (request !== revision) return
    manual.hidden = false
    by('status').textContent = '선택한 주소를 길게 누르거나 복사 키를 누르세요.'
    manual.focus()
    manual.select()
  }
}
large.onclick = () => {
  if (large.hasAttribute('data-retry')) return draw()
  const img = zoom.querySelector('img')
  img.src = poster.src
  img.alt = poster.alt
  zoom.showModal()
}
zoom.onclick = () => zoom.close()
zoom.onclose = () => large.focus({ preventScroll: true })
draw()

function measure(index) {
  const { old, latest, runs } = starts[index]
  for (const [i, b] of [...by('network').children].entries()) press(b, i === index)
  const meter = by('meters')
  meter.replaceChildren()
  ;[old, latest].forEach((value, i) => {
    const row = document.createElement('div'),
      bar = document.createElement('span'),
      time = document.createElement('strong')
    bar.style.width = (value * 100) / Math.max(old, latest) + '%'
    time.textContent = (value / 1000).toFixed(3) + '초'
    row.append(i + 34 + '판', bar, time)
    meter.append(row)
  })
  const delta = document.createElement('p')
  delta.textContent =
    latest === old
      ? '같은 시간에 출발'
      : (Math.abs(old - latest) / 1000).toFixed(3) + '초 ' + (latest < old ? '빠르게' : '늦게') + ' 출발'
  meter.append(delta)
  by('method').textContent =
    'Chrome 휴대폰 에뮬레이션 · 390 × 844 · ' +
    (index ? '8 Mbps · 지연 60ms' : '1 Mbps · 지연 150ms · CPU 4배 감속') +
    '. 로컬 서버에서 각각 ' +
    runs +
    '회 측정한 중앙값입니다. 실제 기기와 통신 상태에 따라 달라집니다.'
}
for (const [i, b] of [...by('network').children].entries()) b.onclick = () => measure(i)
measure(0)
