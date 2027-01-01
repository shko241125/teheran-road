const by = (id) => document.getElementById(id)
const full = document.querySelector('dialog')
const controls = [...document.querySelectorAll('#list button')]
let chapter,
  frame = 0
const number = (i) => String(i).padStart(2, '0')
const path = (shot) => 'gallery/' + (shot.includes('/') ? '' : 'v' + chapter.id + '/') + shot + '.jpg'
function button(label, func) {
  const b = document.createElement('button')
  b.setAttribute('aria-label', label)
  b.onclick = func
  return b
}
function mark(buttons, id) {
  buttons.forEach((b, i) => b.setAttribute('aria-pressed', String(i === id)))
  const selected = buttons[id],
    parent = selected.parentNode
  if (
    selected.offsetLeft - parent.offsetLeft < parent.scrollLeft ||
    selected.offsetLeft - parent.offsetLeft + selected.offsetWidth > parent.scrollLeft + parent.clientWidth
  )
    parent.scrollLeft =
      selected.offsetLeft - parent.offsetLeft - parent.clientWidth * 0.5 + selected.offsetWidth * 0.5
}
function swappable(element) {
  const input = element.querySelector('input')
  if (!input) return
  const set = () => {
    element.style.setProperty('--split', input.value + '%')
  }
  input.oninput = set
  set()
}
function showFull() {
  const image = by('mainImage').parentNode.cloneNode(true)
  image.querySelectorAll('[id]').forEach((x) => x.removeAttribute('id'))
  by('big').replaceChildren(image)
  swappable(image)
  by('fullLabel').textContent = by('caption').textContent
}
function show(i) {
  frame = (i + chapter.shots.length) % chapter.shots.length
  const [file, title, before] = chapter.shots[frame]
  mark([...by('strip').children], frame)
  by('mainImage').src = path(file)
  by('mainImage').alt = title
  by('caption').textContent = title + (before ? ' · 선을 끌어 비교' : '')
  by('counter').textContent = number(frame + 1) + ' / ' + number(chapter.shots.length)
  const layer = document.querySelector('.frame .compare')
  layer.hidden = !before
  if (before) {
    by('old').src = path(before)
    by('old').alt = '이전 단계의 ' + title
    layer.querySelector('input').value = 50
    swappable(layer)
  } else by('old').removeAttribute('src')
  if (full.open) showFull()
}
function select(i) {
  chapter = builds[i]
  mark(controls, i)
  by('version').textContent = 'BUILD   ' + chapter.id
  by('stageTitle').textContent = chapter.title
  by('blurb').textContent = chapter.description
  by('test').textContent = chapter.verified
  const launch = by('sceneLink')
  const studio = chapter.id === '14' && document.documentElement.dataset.studio
  const extra = {
    46: ['차고에서 차량 고르기', '?studio=garage'],
    45: ['한이솔 옷장 열기', '?studio=closet'],
    44: ['한이솔 관찰실 열기', '?studio=lab'],
    43: ['관찰실 열기', '?studio=lab'],
    42: ['해솔의 얼굴 보기', '?studio=haesol'],
    41: ['윤해솔 만나기', '?studio=unit'],
    40: ['보리 만나기', '?studio=bori'],
    39: ['열한 명 만나기', '?studio=cast'],
    38: ['해솔의 시선 움직이기', '?studio=gaze'],
    37: ['출발 시각 비교', ''],
    36: ['별과 기록 대결', '?mission=pace&ride=gt&paint=0&weather=sunset'],
    35: ['차 골라 초대하기', ''],
    34: ['물시계 정원 걷기', '?visit=grove'],
    33: ['핸들 직접 돌리기', '?studio=helm'],
    32: ['해솔의 무전 보기', '?studio=radio'],
    31: ['출발 시각 비교', ''],
    30: ['유리홀에서 사진 찍기', '?mission=summer'],
    29: ['유리홀 산책하기', '?visit=steel'],
    28: ['도약 장면 촬영', '?studio=motion'],
    27: ['QR 초대장 열기', ''],
    26: ['3D 도로 카메라', ''],
    25: ['두 주행 비교', ''],
    24: ['글라스타워 걷기', '?visit=glass'],
    23: ['건물 지도 열기', '?atlas=heights'],
    22: ['출발 시간 비교', ''],
    21: ['장비 보기', '?studio=gear'],
    20: ['해솔 살펴보기', '?studio=haesol'],
    19: ['해태 GT 돌려보기', '?studio=haetae'],
    18: ['주행 기록 비교', ''],
    17: ['스틱으로 운전하기', '?controls=stick'],
    16: ['광장 산책하기', '?visit=plaza'],
    15: ['가볍게 출발하기', '?lite=1'],
    14: studio ? ['3D 전시실 열기', ''] : ['게임에서 두 모델 보기', '?studio=pair'],
    13: ['해솔과 설호 S 보기', '?studio=pair'],
    12: ['등강복 보기', '?studio=ascent'],
    '08': ['별의 답장 플레이', '?mission=paper'],
    '09': ['저사양 모드로 플레이', '?lite=1'],
    10: ['소나기 속 주행', '?weather=shower'],
  }[chapter.id]
  by('paceGuide').hidden = chapter.id !== '36'
  by('gardenGuide').hidden = chapter.id !== '34'
  launch.hidden = !extra
  if (extra) {
    launch.firstChild.textContent = extra[0] + ' '
    const replay = {
      37: 'gallery/v37/ready.html',
      35: 'gallery/v35/pass.html',
      31: 'gallery/v31/departure.html',
      27: 'gallery/invite.html',
      26: 'gallery/v26/road.html',
      25: 'gallery/v25/signal.html',
      22: 'gallery/v22/start.html',
      18: 'gallery/v18/replay.html',
    }
    launch.href =
      replay[chapter.id] ||
      studio ||
      (location.protocol === 'file:'
        ? 'Nightline.html'
        : document.querySelector('.play').getAttribute('href')) + extra[1]
  }
  by('items').replaceChildren(
    ...chapter.notes.map((note) => {
      const node = document.createElement('li')
      node.textContent = note
      return node
    })
  )
  by('strip').replaceChildren(
    ...chapter.shots.map(([file, title], i) => {
      const b = button(title, () => show(i))
      const img = document.createElement('img')
      img.alt = ''
      img.loading = 'lazy'
      img.src = path(file)
      b.append(img)
      return b
    })
  )
  show(0)
}
for (const [i, v] of builds.entries()) {
  const b = button(v.label, () => {
    select(i)
    history.replaceState(null, '', '#build-' + v.id)
  })
  const s = document.createElement('span')
  s.textContent = v.id
  b.append(s, v.label)
  by('list').append(b)
  controls.push(b)
}
for (const b of document.querySelectorAll('.prev,.next'))
  b.onclick = () => show(frame + (b.classList.contains('prev') ? -1 : 1))
by('zoom').onclick = () => {
  showFull()
  full.showModal()
}
full.querySelector('.close').onclick = () => full.close()
full.onkeydown = (e) => {
  if (e.target.matches('input')) return
  if (e.key === 'ArrowLeft') show(frame - 1)
  if (e.key === 'ArrowRight') show(frame + 1)
}
full.onclick = (e) => {
  if (e.target === full) full.close()
}
function locationBuild() {
  const i = builds.findIndex((v) => '#build-' + v.id === location.hash)
  select(Math.max(0, i))
  if (i !== -1) requestAnimationFrame(() => by('builds').scrollIntoView())
}
locationBuild()
addEventListener('hashchange', () => {
  if (location.hash.startsWith('#build-')) locationBuild()
})
if (location.protocol === 'file:')
  for (const link of document.querySelectorAll('a[href="play/index.html"]')) link.href = 'Nightline.html'
