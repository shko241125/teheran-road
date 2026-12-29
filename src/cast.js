import { cast } from './cast-list.js'
import { move, curbY } from './footpaths.js'

// There is at least a block between appearances. Share one decoded actor
// between the viewer and street. A newer selection owns the only request.
export function actorPool(
  load = async (id, signal) => {
    const module = await import('./cast-model.js')
    signal.throwIfAborted()
    return module.loadActor(id, signal)
  }
) {
  let current, pending
  function cancel() {
    pending?.controller.abort()
    pending = null
  }
  function get(id) {
    if (pending?.id === id) return pending.promise
    cancel()
    if (current?.id === id) return Promise.resolve(current)
    const controller = new AbortController()
    const { signal } = controller
    const timer = setTimeout(() => controller.abort(), 30000)
    const promise = load(id, signal)
      .then((actor) => {
        if (signal.aborted) {
          actor.dispose()
          signal.throwIfAborted()
        }
        current?.dispose()
        current = actor
        return actor
      })
      .finally(() => {
        clearTimeout(timer)
        if (pending?.controller === controller) pending = null
      })
    pending = { id, controller, promise }
    return promise
  }
  return {
    get,
    cancel,
    get current() {
      return current
    },
    get loading() {
      return pending?.id
    },
  }
}

export function meetOnFoot(game, pedestrian, t) {
  // Place both people on the same checked stretch of pavement. Synchronise
  // the route clock, then let the normal pedestrian loop take over.
  pedestrian.start = pedestrian.elapsed * 0.5
  pedestrian.delay = t
  pedestrian.stalled = 0
  move(pedestrian, t)
  const { x, z } = pedestrian
  game.newRun(true)
  game.place(z + 6, 13.6)
  game.car = { x: game.x, z: game.z, a: game.a }
  game.s.set([x - 0.68, z + 2.05, 0.04, 0, 0])
  game.walk = true
}

// Reuse the path's existing contact shadow, turn timing and yield behaviour.
// Until the full rig is ready the ordinary instanced pedestrian is drawn.
export function streetCast(scene, list, pool) {
  const bubble = document.getElementById('streetLine')
  const routes = new Map()
  for (const person of cast) {
    const a = list[person.path]
    a.person = person
    routes.set(person.id, a)
  }
  let talking,
    displayed,
    failed,
    retry = 0
  function greeting(a, game, ds) {
    return game.walk && game.stage === 4 && ds < 3.3 ** 2 && pool.current?.id === a.person.id
  }
  function start(game, dt) {
    talking = undefined
    if (!pool.current) return false
    pool.current.root.visible = false
    const a = routes.get(pool.current.id)
    // Hold the walk clock before sampling so a variable frame interval
    // can't shuffle the speaker back and forth along the pavement.
    if (a.person === displayed) a.delay += dt
    return greeting(a, game, (game.x - a.x) ** 2 + (game.z - a.z) ** 2)
  }
  function draw(a, game, t, dt, distance, fade) {
    const person = a.person
    if (distance > 34) return false
    if (fade < 0.45) return pool.current?.id === person.id
    if (pool.current?.id !== person.id) {
      if (game.walk && !pool.loading && (failed !== person || t > retry)) {
        pool.get(person.id).catch(() => {
          failed = person
          retry = t + 12
        })
      }
      return false
    }
    const actor = pool.current
    const speak = greeting(a, game, distance * distance)
    if (speak) talking = person
    const { root } = actor
    const entering = root.parent !== scene || !a.appeared || t - a.appeared > 0.3
    if (root.parent !== scene) scene.add(root)
    root.visible = true
    root.position.set(a.x, curbY(a.x, a.z), a.z)
    const yaw = speak ? Math.atan2(game.x - a.x, game.z - a.z) : Math.PI - a.a
    const change = yaw - root.rotation.y
    root.rotation.y = entering
      ? yaw
      : root.rotation.y + Math.atan2(Math.sin(change), Math.cos(change)) * (1 - Math.exp(-14 * dt))
    a.appeared = t
    const walk = !speak && a.amp > 0.25
    actor.pose(speak ? 'talk' : walk ? 'walk' : 'idle', dt, walk ? a.pace / 1.36 : 1, entering)
    return true
  }
  function end() {
    if (talking === displayed) return
    displayed = talking
    if (talking) {
      bubble.firstElementChild.textContent = talking.name
      bubble.lastElementChild.textContent = talking.line
    }
    bubble.hidden = !talking
  }
  return { start, draw, end, greeting }
}
