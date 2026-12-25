const get = (id) => document.getElementById(id)
const two = (n) => String(n).padStart(2, '0')
const sec = (t) => (t / 60).toFixed(2)
const hints = [
  ['출발 직후', '바로 앞차가 없다면 2차로에서 속도를 올려요. 첫 문이 가까워지면 가속에 집중하세요.'],
  ['바깥 차로로', '신호를 지나 오른쪽으로 옮겨요. 옆에 차가 있으면 억지로 좁은 틈에 들어가지 마세요.'],
  ['다시 안쪽으로', '한 번에 여러 차로를 가로지르기보다 짧은 입력을 두세 번 나눠 보세요.'],
  ['선릉으로 가는 길', '4차로에서는 오른쪽 기둥에 너무 가까워져요. 여유가 있다면 3차로로 들어가세요.'],
  [
    '선릉역을 지나서',
    '두 문 사이가 가장 긴 구간이에요. 신호를 보고 교차로를 지나면 안쪽 차로를 살펴보세요.',
  ],
  [
    '오른쪽 두 차로',
    '앞차와 가까워지기 전에 오른쪽에 자리를 잡아요. 문을 지나자마자 다음 차로를 확인하세요.',
  ],
  ['짧은 직선', '오른쪽에서 왼쪽으로 옮길 시간은 길지 않아요. 다음 문이 보이면 움직일 준비를 하세요.'],
  ['바깥으로 한 번 더', '왼쪽 차로가 비어 보여도 다음 문은 오른쪽이에요. 지나치게 멀리 돌아가지 마세요.'],
  ['마지막 왼쪽', '마지막 문 직전의 가장 짧은 연결 구간이에요. 안쪽 두 차로 중 가까운 쪽을 골라요.'],
  ['삼성역의 굽은 길', '끝 차로에서는 길이 휘면서 문을 살짝 벗어날 수 있어요. 3차로를 노려 보세요.'],
]
const params = new URLSearchParams(location.search)
let car = course.cars.find((c) => c.slug === params.get('ride')) || course.cars[0]
let gate = Number(params.get('gate')) - 1
if (!Number.isInteger(gate) || gate < 0 || gate > 9) gate = 0
let leg = [],
  first,
  last,
  start,
  end,
  rate = 1,
  frame = 0,
  previous = 0,
  tick
const xOf = (z) => 48 + (556 * (z - start)) / (end - start)
const yOf = (side) => 22 + (side * 256) / 15.36
const point = ([t, z, side]) => [xOf(z), yOf(side)].map((n) => n.toFixed(2)).join(',')
const line = (rows) => 'M' + rows.map(point).join('L')
const local = location.protocol === 'file:'
const where = local ? '../../Nightline.html' : get('launch').getAttribute('href').split('?')[0]
function show(t) {
  tick = Math.max(first, Math.min(t, last))
  let i = 1
  while (i < leg.length - 1 && leg[i][0] < tick) i++
  const [a, u, v] = leg[i - 1],
    [b, w, y] = leg[i],
    f = (tick - a) / (b - a)
  const z = u + (w - u) * f,
    side = v + (y - v) * f
  const path = leg.slice(0, i)
  path.push([tick, z, side])
  const angle = (Math.atan2(yOf(y) - yOf(v), xOf(w) - xOf(u)) * 180) / Math.PI
  get('path').setAttribute('d', line(path))
  get('haetae').setAttribute('transform', 'translate(' + point(path.at(-1)) + ') rotate(' + angle + ')')
  get('clock').textContent = sec(tick) + '초'
  get('lane').textContent = Math.max(1, Math.min(4, 1 + Math.floor(side / 3.84))) + '차로'
  const left = Math.max(0, Math.ceil(course.gates[gate][0] - z))
  get('toDoor').textContent = left ? left + 'm 앞' : '통과'
  get('tick').value = Math.round(tick)
  get('tick').setAttribute('aria-valuetext', sec(tick) + '초, ' + left + 'm 남음')
}
function stop() {
  cancelAnimationFrame(frame)
  frame = previous = 0
  get('watch').textContent = tick === last ? '다시' : '재생'
}
function step(now) {
  if (previous) show(tick + (now - previous) * 0.06 * rate)
  previous = now
  if (tick >= last) stop()
  else frame = requestAnimationFrame(step)
}
function select() {
  first = car.ticks[gate - 1] || 0
  last = car.ticks[gate]
  leg = car.line.filter((r) => r[0] >= first && r[0] <= last)
  start = leg[0][1]
  end = leg.at(-1)[1]
  get('total').textContent = sec(car.ticks.at(-1)) + '초'
  get('door').textContent = two(gate + 1)
  get('split').textContent = sec(last)
  get('leg').textContent = sec(last - first)
  get('gateArt').setAttribute('transform', 'translate(0 ' + yOf(course.gates[gate][1]) + ')')
  get('gateText').textContent = two(gate + 1)
  get('ghost').setAttribute('d', line(leg))
  get('tick').min = first
  get('tick').max = last
  get('name').textContent = hints[gate][0]
  get('tip').textContent = hints[gate][1]
  get('launch').href = where + '?mission=pace&ride=' + car.slug + '&paint=0&weather=sunset'
  for (const b of get('garage').children) b.setAttribute('aria-pressed', String(car.slug === b.dataset.key))
  for (const b of get('choices').children)
    b.setAttribute('aria-pressed', String(gate === Number(b.dataset.key)))
  show(first + (last - first) * 0.6)
  stop()
  if (!local) history.replaceState(null, '', '?ride=' + car.slug + '&gate=' + (gate + 1))
}
function put(group, label, key, aria, action) {
  const b = document.createElement('button')
  b.type = 'button'
  b.textContent = label
  b.dataset.key = key
  b.setAttribute('aria-label', aria)
  b.onclick = () => {
    action()
    select()
  }
  get(group).appendChild(b)
}
for (const c of course.cars) put('garage', c.name, c.slug, c.name, () => (car = c))
course.gates.forEach((d, i) => put('choices', two(i + 1), i, i + 1 + '번 게이트', () => (gate = i)))
get('tick').oninput = (e) => {
  show(+e.currentTarget.value)
  stop()
}
get('rate').onclick = () => {
  rate = rate === 1 ? 0.5 : rate === 0.5 ? 2 : 1
  get('rate').textContent = rate + '×'
}
get('watch').onclick = () => {
  if (frame) return stop()
  if (tick === last) show(first)
  get('watch').textContent = '정지'
  frame = requestAnimationFrame(step)
}
document.addEventListener('visibilitychange', () => {
  if (document.hidden) stop()
})
select()
