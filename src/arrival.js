// One logical request for the detail module even if a background warm-up,
// a keyboard shortcut and a second finger all arrive together. A late
// completion can warm the cache. It cannot replay a cancelled command.
export function arrival(load, { limit = 12000 } = {}) {
  let value,
    latest,
    attempts = 0
  const status = () => (value ? 'ready' : latest ? 'loading' : attempts ? 'failed' : 'cold')
  function request() {
    if (value) return Promise.resolve(value)
    if (latest) return latest
    const n = attempts++
    let timer
    const start = Promise.resolve().then(() => load(n))
    const timeout = new Promise((_, fail) => {
      timer = setTimeout(() => fail(new Error('Module took too long')), limit)
    })
    const flight = Promise.race([start, timeout])
      .then((module) => {
        value = module
        return value
      })
      .finally(() => {
        clearTimeout(timer)
        if (latest === flight) latest = undefined
      })
    latest = flight
    return flight
  }
  return {
    request,
    status,
    get current() {
      return value
    },
  }
}
