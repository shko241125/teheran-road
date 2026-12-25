import { arrival } from './arrival.js'

// Coalesce an early key or touch with the warm-up that follows the first
// road frame. Keep simulation time still while an explicit command waits.
export function crewGate({ hold, restore, west }) {
  const by = (id) => document.getElementById(id)
  const dialog = by('kitDialog'),
    line = by('kitInfo'),
    retry = by('kitTry')
  const path = by('runtime').dataset.crew
  const kit = arrival((attempt) => {
    // A failed native module import can be cached by URL. Use the same
    // build's fingerprint and a fresh query on explicit retries.
    if (path && attempt) return import(new URL(path + '?retry=' + attempt, document.baseURI).href)
    return import('./crew-kit.js')
  })
  const site = by('runtime').dataset.grove
  const garden = arrival((attempt) => {
    if (site && attempt) return import(new URL(site + '?retry=' + attempt, document.baseURI).href)
    return import('./grove-scene.js')
  })
  // A single cancellable request for the entire walk. Each dependency
  // coalesces with its own warm-up and retries only the missing asset.
  const grove = {
    get current() {
      return garden.current && west.current && kit.current
    },
    request: () => Promise.all([garden.request(), west.request(), kit.request()]),
  }
  const bundle = (area) => (area === 'garden' ? grove : area ? west : kit)
  let command, timer, token
  function show() {
    by('kitName').textContent =
      command.area === 'garden' ? '역삼역 · 물시계 정원' : command.area ? '선릉역 · 역삼역' : '해솔의 장비'
    line.textContent =
      command.area === 'garden'
        ? '정원의 계단과 물길을 준비하고 있습니다.'
        : command.area
          ? '다음 구간의 건물과 골목을 준비하고 있습니다.'
          : '해솔과 현장 장비를 불러오고 있습니다. 준비가 끝나면 바로 이어집니다.'
    retry.hidden = true
    if (!dialog.open) dialog.showModal()
  }
  function finish(ok) {
    const take = command
    if (!take) return
    command = null
    clearTimeout(timer)
    if (dialog.open) dialog.close()
    restore(token)
    if (ok) take.run()
    else take.cancel?.()
  }
  function launch() {
    const expected = command
    bundle(expected.area)
      .request()
      .then(
        () => {
          if (expected === command) finish(true)
        },
        () => {
          if (expected !== command) return
          clearTimeout(timer)
          show()
          line.textContent =
            (expected.area ? '지도' : '장비') + ' 파일을 받지 못했습니다. 연결을 확인하고 다시 받아 주세요.'
          retry.hidden = false
          retry.focus()
        }
      )
  }
  retry.onclick = () => {
    if (!command || retry.hidden) return
    show()
    launch()
  }
  function cancel() {
    finish(false)
  }
  dialog.oncancel = (e) => {
    e.preventDefault()
    cancel()
  }
  by('kitBack').onclick = cancel
  return {
    get busy() {
      return !!command
    },
    get current() {
      return kit.current
    },
    garden,
    grove,
    status: kit.status,
    request: kit.request,
    cancel,
    run(action, onCancel, area = false) {
      if (command) return
      if (bundle(area).current) return action()
      command = { run: action, cancel: onCancel, area }
      token = hold()
      timer = setTimeout(show, 120)
      launch()
    },
  }
}
