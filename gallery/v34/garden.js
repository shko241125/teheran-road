const by = (id) => document.getElementById(id)
const { outline: site, survey, measured } = garden
const route = measured.route
let close = true,
  base = false,
  choice = 0,
  index = 0
const chapters = [
  [
    'court',
    '가로수 사이로',
    '왼쪽 원을 위로 밀면 계단을 향해 걷습니다. 서두르지 않아도 괜찮아요. 동그란 잔디밭 네 곳이 왼편에 보입니다.',
  ],
  [
    'tide',
    '광장의 2',
    '물시계 앞에 금빛 발판이 있습니다. 한 번 밟으면 푸른빛이 들어옵니다. 다시 밟아도 켜진 채로 남습니다.',
  ],
  [
    'flight',
    '첫 계단참의 1',
    '위쪽을 향한 채 원을 오른쪽으로 조금 기울여 보세요. 첫 번째 계단참 오른편에 두 번째 발판이 있습니다.',
  ],
  [
    'deep',
    '반대쪽의 9',
    '두 번째 계단참에 오르면 왼쪽으로 건너가세요. 세 숫자를 모으는 순서는 자유입니다.',
  ],
  [
    'dial',
    '두 시 십구 분',
    '테라스에 서서 바늘 돌리기를 누르세요. 황동 눈금 위의 바늘이 수조의 시계와 함께 돌면, 별이 남긴 무전이 자막으로 나타납니다.',
  ],
  [
    'vantage',
    '다시 테헤란로로',
    '차량 안내를 켜고 스틱을 위로 미세요. 난간을 따라 계단을 내려가 처음 세워 둔 차로 돌아갑니다.',
  ],
]
const metres = [0]
for (let i = 1; i < route.length; i++)
  metres.push(metres[i - 1] + Math.hypot(route[i][1] - route[i - 1][1], route[i][2] - route[i - 1][2]))
const terrace = route.findIndex((r) => r[1] >= 106.3)
const back = route.findIndex((r, i) => i > terrace && route[i - 1][1] - r[1] > 0.5)
const bounds = [0, 1, 3, 7].map((b) => route.findIndex((r) => r[4] === b)).concat(terrace, back)
const picks = [0, bounds[1] + 1, bounds[2] + 1, bounds[3] + 1, back - 1, route.length - 1]
by('path').max = route.length - 1
if (location.protocol === 'file:') by('start').href = '../../Nightline.html?visit=grove'
const NS = 'http://www.w3.org/2000/svg'
function svg(parent, tag, styles, word) {
  const n = document.createElementNS(NS, tag)
  for (const [key, v] of Object.entries(styles)) n.setAttribute(key, v)
  if (word !== undefined) n.textContent = word
  by(parent).append(n)
  return n
}
function xy([x, z]) {
  return close
    ? [255 + (z - 530) * 4.78, 230 - (x - 91.1) * 4.78]
    : [255 + (z - 513) * 2.422, 230 - (x - 122.42) * 2.422]
}
function line(id, p, stroke, w = 1, fill = 'none', closed = false, attr = {}) {
  return svg(id, 'path', {
    d:
      'M' +
      p
        .map(xy)
        .map((a) => a.join(' '))
        .join('L') +
      (closed ? 'Z' : ''),
    fill,
    stroke,
    'stroke-width': w,
    'stroke-linecap': 'round',
    'stroke-linejoin': 'round',
    ...attr,
  })
}
function rect(x, z, w, d, fill, edge = 'none') {
  line(
    'field',
    [
      [x - w / 2, z - d / 2],
      [x + w / 2, z - d / 2],
      [x + w / 2, z + d / 2],
      [x - w / 2, z + d / 2],
    ],
    edge,
    1.1,
    fill,
    true
  )
}
function ring(id, p, r, fill, stroke = 'none', width = 1.5) {
  const [cx, cy] = xy(p)
  return svg(id, 'circle', { cx, cy, fill, r, stroke, 'stroke-width': width })
}
function name(id, p, text, size = 16, color = '#ffeec8', edge = '#132c31') {
  const [x, y] = xy(p)
  return svg(
    id,
    'text',
    {
      x,
      y,
      fill: color,
      'text-anchor': 'middle',
      'dominant-baseline': 'central',
      'font-size': size,
      stroke: edge,
      'stroke-width': edge === 'none' ? 0 : 3,
    },
    text
  )
}
function plan() {
  for (const key of ['plan', 'field', 'type', 'scale']) by(key).replaceChildren()
  const k = close ? 4.78 : 2.422
  for (const type of [
    'commercial',
    'outer',
    'pedestrian',
    'grass',
    'garden',
    'office',
    'footway',
    'service',
  ]) {
    for (const [id, kind, p] of survey.ways) {
      if (kind !== type) continue
      const road = kind === 'footway' || kind === 'service'
      const [fill, stroke, width] = {
        commercial: ['#233d40', '#80938b', 1.32],
        outer: ['#798c82', '#b2c4b4', 0.92],
        pedestrian: ['#798c82', '#b2c4b4', 0.93],
        grass: ['#5b9463', '#94c891', 1.24],
        garden: ['#44805e', '#64ad82', 1.07],
        office: ['url(#facade)', '#c0dcd8', 1.5],
        footway: ['none', '#d7dbcb', 3.15],
        service: ['none', '#638287', 3.35],
      }[kind]
      const result = line('plan', p, stroke, width, fill, !road)
      result.dataset.way = id
    }
  }
  for (const [x, z, w, d] of site.beds) rect(x, z, w, d, '#234b3e', '#91b38c')
  for (const [x, z, w, d] of site.kiosks) rect(x, z, w, d, '#745843', '#e0b786')
  for (const [x, z, w, d] of site.pools) rect(x, z, w, d, '#288e9c', '#62dbce')
  for (const loc of site.roundBeds) ring('field', loc, k * 1.49, '#32654d', '#95be85', 1.3)
  for (const radius of [3.53, 2.36]) ring('field', [75.1, 544.4], k * radius, '#133f42', '#ffda84')
  const span = site.end - site.toe
  rect(site.toe + span / 2, site.axis, span, 9, '#d2bb95', '#f4daa9')
  for (const x of site.treads)
    line(
      'field',
      [
        [x, 530.5],
        [x, 539.5],
      ],
      '#675f52',
      0.91
    )
  ring('field', [110.86, 535], 3.41 * k, '#19403e', '#f7d389', 1.4)
  if (close) {
    name('type', [118.1, 500.4], '서관 36F', 19)
    name('type', [134.67, 546.9], '동관 35F', 18)
    name('type', [47, 502.9], '테헤란로', 19, '#d6e6e1')
    if (!base) {
      line(
        'type',
        [
          [75.1, 548.5],
          [75.1, 553.4],
        ],
        '#ffeec8',
        1.6
      )
      name('type', [120.77, 535], '테라스', 17)
      name('type', [75.1, 559.7], '물시계', 17)
      name('type', [54, 536.4], '출발', 16)
    }
  } else {
    name('type', [98.1, 490], '서관 36F', 19)
    name('type', [160.6, 533], '동관 35F', 19)
    name('type', [41.07, 483], '테헤란로', 17, '#deebe2')
    if (!base) name('type', [92.1, 561.87], '정원', 17)
  }
  const l = (close ? 10 : 20) * k
  svg('scale', 'path', {
    d: 'M' + (489 - l) + ' 429v6h' + l + 'v-6',
    stroke: '#ffeacc',
    'stroke-width': 2,
    fill: 'none',
  })
  svg(
    'scale',
    'text',
    {
      x: 488 - l * 0.48,
      y: 421,
      'text-anchor': 'middle',
      style: 'font:600 14px monospace',
      fill: '#ffeacc',
    },
    close ? '10 m' : '20 m'
  )
  trace()
}
function trace() {
  by('trip').replaceChildren()
  if (base) return
  const at = route[index],
    where = (r) => [r[1], r[2]]
  const full = route.map(where)
  line('trip', full, '#162f33', close ? 6 : 4)
  line('trip', full, '#ffdf91', close ? 2.64 : 1.85, 'none', false, { 'stroke-dasharray': '3 6' })
  if (index) line('trip', full.slice(0, index + 1), '#ffbe44', close ? 3.93 : 2.45)
  for (const [i, stamp] of site.stamps.entries()) {
    const ink = at[4] & (1 << i) ? '#8ff8df' : '#ffce73'
    ring('trip', stamp, close ? 11.88 : 7.34, ink, '#113232', 2)
    if (close) name('trip', stamp, stamp[3], 17, '#132c31', 'none')
  }
  const pos = where(at)
  ring('trip', pos, close ? 8 : 6, '#fffef0', '#092c29', 2.41)
  ring('trip', pos, close ? 3.9 : 3, '#148b83')
}
function show(i) {
  index = Math.max(0, Math.min(i, route.length - 1))
  choice = bounds.findLastIndex((k) => k <= index)
  const [src, title, caption] = base
    ? [
        'corner',
        '센터필드 동관과 서관',
        '지도에는 공개된 건물 윤곽, 4개 보행 구역과 녹지를 표시했습니다. 사진은 같은 장소를 게임 안에서 바라본 모습입니다.',
      ]
    : chapters[choice]
  if (by('shot').getAttribute('src') !== 'field34-' + src + '.jpg')
    by('shot').src = 'field34-' + src + '.jpg'
  by('shot').alt = '게임 장면 · ' + title
  by('title').textContent = title
  by('caption').textContent = caption
  by('index').textContent = base ? 'OPENSTREETMAP' : '0' + (choice + 1) + ' / 06'
  by('path').value = index
  const label = metres[index].toFixed(1) + ' m  ·  높이 ' + route[index][3].toFixed(1) + ' m'
  by('value').textContent = label
  by('path').setAttribute('aria-valuetext', title + ' ' + label)
  trace()
}
function layer(only) {
  if (base === only) return
  base = only
  document.body.classList.toggle('source', base)
  by('mapOnly').setAttribute('aria-pressed', String(base))
  by('additions').setAttribute('aria-pressed', String(!base))
  changeView(!only)
}
function changeView(v) {
  close = v
  by('zoom').setAttribute('aria-pressed', String(close))
  by('zoom').textContent = close ? '전체 보기' : '확대 보기'
  plan()
  show(index)
}
by('mapOnly').onclick = () => layer(true)
by('additions').onclick = () => layer(false)
by('zoom').onclick = () => changeView(!close)
by('prev').onclick = () => show(picks[(choice + 5) % 6])
by('next').onclick = () => show(picks[(choice + 1) % 6])
by('path').oninput = (e) => show(+e.target.value)
changeView(close)
