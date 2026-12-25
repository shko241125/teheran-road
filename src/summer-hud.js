import { badges } from './episode.js'
import { memories } from './summer.js'
import qr from './summer-qr.json'
import layout from './summer.css'

const $ = (id) => document.getElementById(id)
const label = (id, str) => {
  const node = $(id)
  if (node.textContent !== str) node.textContent = str
}

export function summerHUD(g, touch, motion) {
  const p = g.stage === 9 && g.summer
  const panel = $('focusHUD')
  if (p && !$('insetFilm')) {
    const style = document.createElement('style')
    style.id = 'insetFilm'
    style.textContent = layout
    document.head.append(style)
  }
  if (printed && printed !== g.summer) clearPrint()
  if (!p && panel.hidden) return
  document.body.classList.toggle('summerWalk', !!p)
  panel.hidden = !p
  if (!p) {
    $('stick').dataset.cue = ''
    $('use').classList.remove('framed')
    return
  }
  const review = p.phase === 'review',
    ready = p.near || review,
    right = p.delta > 0
  panel.classList.toggle('review', review)
  panel.classList.toggle('centred', ready)
  panel.classList.toggle('precise', p.perfect)
  $('retake').hidden = !review
  $('use').classList.toggle('framed', ready)
  $('stick').dataset.cue = ready ? '' : right ? 'KeyD' : 'KeyA'
  for (const [i, node] of [...$('focusDots').children].entries()) {
    node.classList.toggle('lit', p.points.length > i)
    node.classList.toggle('active', i === p.index)
  }
  const missed = p.feedback > 0 && !ready
  const hint = review
    ? (p.points[p.index] === 330 ? '은빛 초점' : '사진에 담았어요') + '　+' + p.points[p.index]
    : ready
      ? p.perfect
        ? '은빛 초점'
        : '초점이 맞았어요'
      : missed
        ? right
          ? '오른쪽으로 조금 더　→'
          : '←　왼쪽으로 조금 더'
        : right
          ? '오른쪽으로　→'
          : '←　왼쪽으로'
  label('focusHint', hint)
  const scale = Math.tanh(p.delta * 1.45)
  $('focusBar').style.setProperty('--aim', (50 + scale * 47).toFixed(2) + '%')
  const detail = review
    ? touch
      ? p.index === 2
        ? '엽서에 담기'
        : '다음 사진으로'
      : 'E ' + (p.index === 2 ? '엽서 만들기' : '다음 장면') + '  ·  R 다시 찍기'
    : ready
      ? touch
        ? '촬영을 누르세요'
        : 'E로 촬영'
      : p.fine
        ? '정밀 이동  ·  두 원을 맞추세요'
        : Math.abs(p.delta) > 0.34
          ? touch
            ? '좌우 이동 · 두 빛을 겹치세요'
            : 'A  D  좌우 이동  ·  Space 정밀'
          : touch
            ? '정밀 버튼을 누른 채 이동'
            : 'Space를 누른 채 이동'
  label('focusCue', detail)
  $('lens').classList.toggle('blink', motion && review && p.time < 0.19)
}

export function postcard(p) {
  const card = document.createElement('canvas')
  card.width = 1080
  card.height = 1350
  const c = card.getContext('2d')
  const blue = '#102e40',
    ink = '#233f4a',
    jade = '#006d68',
    peach = '#ed6438'
  function box(x, y, w, h, color) {
    c.fillStyle = color
    c.fillRect(x, y, w, h)
  }
  function type(value, x, y, n, color = ink, weight = 650, width = 975, family = 'ui') {
    c.fillStyle = color
    c.font = weight + ' ' + n + 'px ' + family + ', Arial, sans-serif'
    c.fillText(value, x, y, width)
  }
  function rule(x, y, w) {
    box(x, y, w, 2, '#96a49b')
  }
  box(0, 0, 1080, 1350, '#faf4df')
  box(0, 0, 1080, 15, jade)
  type('심야선    /    여름 우편국', 50, 67, 25, jade, 850)
  type('TEHERAN–RO    •    SEOUL     05', 675, 66, 22, jade, 850, 355, 'Arial')
  rule(50, 87, 980)
  type('유리 속의 여름', 48, 167, 71, blue, 850)
  type('윤해솔    ×    윤별', 747, 157, 29, ink, 700, 283)
  const verses = [
    ['소나기가 지나면', '종이배를 말렸다.'],
    ['창가에 비친 막차.', '어깨가 따뜻했다.'],
    ['한 정거장쯤 더,', '나란히 가고 싶었다.'],
  ]
  for (let i = 0; i < 3; i++) {
    const top = 202 + i * 291
    const side = i === 1
    const x = side ? 50 : 746
    const y = top + 35
    c.drawImage(p.pictures[i], side ? 334 : 50, top, 696, 278)
    box(x, top, 284, 278, ['#ffe0ae', '#cdeae2', '#d5e7e8'][i])
    type('0' + (i + 1), x + 26, y + 12, 31, side ? jade : ink, 850)
    type('+' + p.points[i], x + 194, y + 10, 25, ink, 700)
    type(memories[i].title, x + 26, y + 72, 35, blue, 840, 236)
    rule(x + 26, y + 94, 230)
    verses[i].forEach((line, n) => type(line, x + 26, y + 143 + 38 * n, 25, ink, 580, 233))
  }
  rule(50, 1090, 980)
  type('별아, 다음 비가 오면 내가 창가에 앉을래.', 50, 1161, 36, blue, 830, 715)
  type('테헤란로 440    /    유리홀에서 함께 찍은 세 장', 50, 1216, 26, jade, 680, 697)
  type('심야선    /    ' + p.score + '점', 50, 1294, 28, blue, 800)
  type('휴대폰으로 비춰서 촬영 시작   →', 395, 1293, 23, ink, 650, 364)
  const n = qr.rows.length
  const pitch = Math.floor(240 / (n + 8))
  const size = (n + 8) * pitch
  const x = 1030 - size,
    y = 1111
  box(x, y, size, size, '#fff')
  qr.rows.forEach((line, row) => {
    for (let j = 0; j < n; j++)
      if (line[j] === '1') box(x + pitch * (j + 4), y + pitch * (row + 4), pitch, pitch, blue)
  })
  box(0, 1339, 1080, 11, peach)
  return card.toDataURL('image/jpeg', 0.955)
}
// Use the same modal as the studio. A photograph never leaves this browser.
function previewPrint() {
  const sheet = $('photoSheet'),
    image = $('printShot'),
    save = $('photoSave')
  if (sheet.open || !$('savePrint').hasAttribute('href')) return
  const title = sheet.getAttribute('aria-label')
  const label = save.textContent,
    alt = image.alt
  sheet.setAttribute('aria-label', '엽서 미리보기')
  $('photoClose').onclick = () => sheet.close()
  image.alt = $('keepsake').alt
  image.src = save.href = $('savePrint').href
  save.download = $('savePrint').download
  save.textContent = '엽서 저장 ↓'
  $('photoStatus').textContent = '1080 × 1350'
  save.hidden = image.hidden = false
  sheet.addEventListener(
    'close',
    () => {
      sheet.setAttribute('aria-label', title)
      image.alt = alt
      save.textContent = label
      image.removeAttribute('src')
      save.removeAttribute('href')
      image.hidden = save.hidden = true
    },
    { once: true }
  )
  sheet.showModal()
}
let printed
function clearPrint() {
  $('keepsake').removeAttribute('src')
  $('savePrint').removeAttribute('href')
  printed = null
}
export function summerPanel(g, mode) {
  const p = g.summer
  const available = p?.phase === 'done' && (mode === 'end' || mode === 'pause') && p.pictures.length === 3
  $('summerCard').hidden = !available
  if (available && printed !== p) {
    const data = postcard(p)
    $('keepsake').src = data
    $('savePrint').href = data
    $('copyMission').dataset.link = qr.address
    $('viewPrint').onclick = previewPrint
    printed = p
  }
  if (printed && printed !== p) clearPrint()
  if (mode !== 'end' || p?.phase !== 'done') return
  $('panel').querySelector('h2').textContent = '한 정거장 더'
  label(
    'story',
    '별에게서 다시 문자가 왔다. “언니, 내일 비 온대.” 해솔은 신발장 위에서 빈 구두 상자를 꺼냈다.'
  )
  const awards = g.newBadges.length
    ? '<div class="reward">새 배지　' + g.newBadges.map((i) => badges[i]).join(' · ') + '</div>'
    : ''
  $('outcome').innerHTML =
    '<div class="summary">' +
    [
      ['촬영', 3 + p.errors + p.retakes + '회'],
      ['은빛 초점', p.silver + '/3'],
      ['합계', p.score],
      ['최고', g.summerBest],
    ]
      .map(([a, b]) => '<span><strong>' + b + '</strong>' + a + '</span>')
      .join('') +
    '</div>' +
    awards
}
