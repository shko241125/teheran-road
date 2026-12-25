const by = (id) => document.getElementById(id)
const timer = by('time'),
  range = document.querySelector('input')
const envs = [...by('options').children]
const trials = [...by('trials').children]
let env = 'mobile',
  trial = 0,
  limit = 0,
  rows,
  id = 0
const labels = ['초기 파일과 실행 준비', '도시', '차량과 교통', '첫 화면', '출발']
const seconds = (n) => (n / 1000).toFixed(3) + '초'
function stop() {
  cancelAnimationFrame(id)
  id = 0
  by('replay').textContent = '▶ 재생'
}
function update() {
  const t = Number(range.value)
  timer.textContent = seconds(t)
  range.setAttribute('aria-valuetext', timer.textContent)
  rows.forEach((r, index) => {
    const track = by('tracks').children[index]
    const stage = r.stops.findIndex((a) => a > t)
    const ready = stage === -1
    track.querySelector('em').textContent = labels[ready ? 4 : stage]
    track.classList.toggle('ready', ready)
    const percent = (100 * Math.min(t, r.total)) / limit + '%'
    track.style.setProperty('--progress', percent)
  })
}
by('replay').onclick = () => {
  if (id) return stop()
  if (+range.value >= limit) range.value = 0
  const origin = performance.now() - Number(range.value)
  by('replay').textContent = 'Ⅱ 정지'
  const step = (now) => {
    range.value = Math.max(0, Math.round(now - origin))
    update()
    if (Number(range.value) < limit) id = requestAnimationFrame(step)
    else stop()
  }
  id = requestAnimationFrame(step)
}
range.oninput = () => {
  stop()
  update()
}
const conditions = {
  mobile: '390×844 화면에 터치 입력, 다운로드 8Mbps와 지연 60ms를 적용했습니다. CPU 속도 제한은 없습니다.',
  slow: '390×844 화면에서 다운로드 1Mbps, 지연 150ms, CPU 4배 감속을 적용했습니다.',
  'slow-lite': '1Mbps, 지연 150ms, CPU 4배 감속에서 반사 효과를 끄고 렌더링 해상도를 제한했습니다.',
  desktop: '1440×900 화면에서 로컬 웹 서버를 열었습니다. 네트워크와 CPU 속도에 제한을 두지 않았습니다.',
  offline: '1440×900 화면에서 파일 하나로 저장한 게임을 새 탭에 열었습니다. 네트워크를 거치지 않습니다.',
}
function display() {
  stop()
  envs.forEach((b) => b.setAttribute('aria-pressed', b.dataset.env === env))
  trials.forEach((b, i) => b.setAttribute('aria-pressed', i === trial))
  by('conditions').textContent =
    conditions[env] +
    (env.startsWith('slow') || env === 'mobile' ? ' 컴퓨터에서 모바일 환경을 재현한 결과입니다.' : '')
  by('play').href =
    (location.protocol === 'file:'
      ? '../../Nightline.html'
      : location.pathname.includes('/showcase/')
        ? '../../../'
        : '../../play/') + (env === 'slow-lite' ? '?lite=1' : '')
  rows = results[env].map((set) => set.trials[trial ? trial - 1 : set.index])
  const diff = rows[0].total - rows[1].total
  by('diff').textContent = seconds(rows[1].total)
  by('saved').textContent = diff
    ? '21판보다 ' + seconds(Math.abs(diff)) + (diff > 0 ? ' 빠름' : ' 느림')
    : '21판과 같음'
  limit = Math.max(...rows.map((row) => row.total))
  range.max = limit
  range.value = limit
  const durations = rows.map((row) => row.stops.map((n, j) => n - (row.stops[j - 1] || 0)))
  by('tracks').innerHTML = rows
    .map(
      (r, i) =>
        '<div class="race"><div class="bench"><strong>' +
        (21 + i) +
        '판</strong><em></em><b>' +
        seconds(r.total) +
        '</b></div><div class="course"><div class="runner"></div>' +
        durations[i]
          .map(
            (num, j) =>
              '<i style="width:' + (100 * num) / limit + '%" title="' + labels[j] + ' ' + num + 'ms"></i>'
          )
          .join('') +
        '</div></div>'
    )
    .join('')
  const values = (title, a, b) =>
    '<tr><th scope="row">' + title + '</th><td>' + a + '</td><td>' + b + '</td></tr>'
  by('stages').innerHTML =
    labels
      .slice(0, 4)
      .map((title, i) => values(title, ...durations.map((v) => v[i] + 'ms')))
      .join('') +
    values('출발까지', ...rows.map((r) => r.total + 'ms')) +
    (env === 'offline' ? '' : values('웹 전송량', ...rows.map((r) => r.kib + ' KiB')))
  update()
}
envs.forEach(
  (b) =>
    (b.onclick = () => {
      env = b.dataset.env
      display()
    })
)
trials.forEach(
  (b, i) =>
    (b.onclick = () => {
      trial = i
      display()
    })
)
display()
