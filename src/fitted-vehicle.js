import * as T from 'three'
import { canvasTexture } from './surface.js'
import { lacquer } from './models.js'
import { gloves } from './cockpit.js'
import { createSleeves } from './sleeves.js'
import { seatedDriver } from './occupant.js'
import { vehicleFit, spinWheels } from './vehicle-fit.js'
import { vehicleParts, rake } from './vehicle-parts.js'
import { clamp } from './sim.js'

const vec = (a) => new T.Vector3(...a)
function group(parent, name, point) {
  const obj = new T.Group()
  obj.name = name
  if (point) obj.position.fromArray(point)
  parent.add(obj)
  return obj
}
function mesh(parent, name, geometry, material) {
  const obj = new T.Mesh(geometry, material)
  obj.name = name
  parent.add(obj)
  return obj
}
function enamel() {
  const mat = lacquer(0xffffff)
  mat.vertexColors = true
  mat.shininess = 66
  mat.specular.setHex(0xa8afc0)
  return mat
}
function finish(key) {
  if (key === 'glass') {
    const mat = lacquer(0x243553, true)
    mat.transparent = true
    mat.opacity = 0.265
    mat.depthWrite = false
    mat.side = T.FrontSide
    return mat
  }
  const alloy = key === 'metal' || key === 'wheel'
  const mat = new T.MeshPhongMaterial({
    vertexColors: true,
    side: T.DoubleSide,
    shininess: alloy ? 46 : 15,
    specular: alloy ? 0x828aa2 : 0x262633,
  })
  if (key === 'headlight') mat.emissive.setHex(0xfff1d5)
  if (key === 'tail_light') mat.emissive.setHex(0x9f0714)
  if (key === 'sign') mat.emissive.setHex(0x584431)
  return mat
}
function panel(parent, bounds, width, height) {
  const size = bounds.getSize(new T.Vector3())
  const tex = canvasTexture(width, height, () => {})
  const plane = mesh(
    parent,
    'instrument',
    new T.PlaneGeometry(size.x, Math.hypot(size.y, size.z)),
    new T.MeshBasicMaterial({ map: tex, toneMapped: false })
  )
  plane.position.copy(bounds.getCenter(new T.Vector3()))
  plane.position.z += 0.002
  plane.rotation.x = -Math.atan2(size.z, size.y)
  return tex
}
function instruments(cabin, displays, id, map) {
  if (!displays.length) return () => {}
  const gauge = panel(cabin, displays[0], 512, 160)
  const route = displays[1] && panel(cabin, displays[1], 512, 300)
  let last = -1,
    refresh = 0
  function update(speed, charge, dt, state) {
    const value = Math.round(Math.abs(speed) * 3.6)
    const key = value * 1000 + Math.round(charge) + (speed < 0 ? 1e6 : 0)
    if (key !== last) {
      last = key
      const c = gauge.image.getContext('2d')
      c.fillStyle = '#08131d'
      c.fillRect(0, 0, 512, 160)
      c.textAlign = 'center'
      c.font = '900 100px Arial'
      c.fillStyle = 'white'
      c.fillText(value, 227, 124)
      c.fillStyle = '#95f9ea'
      c.font = 'bold 34px Arial'
      c.fillText('km/h', 373, 117)
      c.fillStyle = '#daf865'
      c.font = 'bold 47px Arial'
      c.fillText(speed < -0.1 ? 'R' : value ? 'D' : 'P', 53, 105)
      c.fillStyle = '#445563'
      c.fillRect(36, 16, 440, 7)
      c.fillStyle = '#bffa55'
      c.fillRect(36, 16, (440 * charge) / 100, 7)
      gauge.needsUpdate = true
    }
    refresh -= dt
    if (route && refresh <= 0 && map()) {
      map()(route.image.getContext('2d'), 512, 300, id, state)
      route.needsUpdate = true
      refresh = 0.18
    }
  }
  update(0, 100, 0)
  return update
}
export function steerColumn(wheel, fit, turn) {
  if (fit.bike) wheel.rotation.y = -turn * 0.41
  else wheel.rotation.z = -turn * 1.204
}
export function fittedVehicle(id, initialMap) {
  const fit = vehicleFit[id]
  const root = new T.Group()
  root.name = 'vehicle ' + fit.key
  const cabin = group(root, 'coach')
  const paint = enamel()
  let map = initialMap,
    wheel,
    tail,
    hands,
    sleeves,
    screen,
    street,
    driver,
    blink = [],
    last,
    lean = 0
  const car = {
    root,
    cabin,
    paint,
    fit,
    mirrors: [],
    update,
    attach(draw) {
      map = draw
      screen?.(0, 100, 0.2)
    },
    loaded: false,
    load,
  }
  function load() {
    car.ready = vehicleParts(id).then(({ parts, wheels, displays }) => {
      const interior = group(cabin, 'cabin')
      const tilt = group(interior, 'column', fit.hub)
      if (!fit.bike) tilt.rotation.x = rake
      wheel = group(tilt, 'steering')
      wheel.userData.nativeVehicle = fit.key
      const alloy = finish('wheel')
      for (const { p, mirror, name } of wheels) {
        const pivot = group(root, 'knuckle', p)
        const spin = group(pivot, 'rolling')
        const tyre = mesh(spin, name, parts.wheel, alloy)
        if (mirror) tyre.rotation.y = Math.PI
        if (parts.caliper) {
          const brake = mesh(pivot, 'caliper', parts.caliper, alloy)
          if (mirror) {
            brake.scale.x = -1
          }
        }
      }
      for (const [key, geometry] of Object.entries(parts)) {
        if (key === 'wheel' || key === 'caliper') continue
        const mat = key === 'paint' ? paint : finish(key)
        const obj = mesh(
          key === 'steering' || (fit.bike && key === 'mirrors')
            ? wheel
            : key === 'interior'
              ? interior
              : cabin,
          key,
          geometry,
          mat
        )
        if (key === 'mirrors') car.mirrors.push({ pane: obj, backing: mat })
        if (key === 'glass') obj.renderOrder = 2
        if (key === 'tail_light') tail = mat
        if (key.startsWith('beacon')) blink.push(mat)
      }
      if (!car.mirrors.length) {
        const backing = finish('glass')
        const geo = new T.PlaneGeometry(0.24, 0.07)
        const uv = geo.attributes.uv
        for (let i = 0; i < uv.count; i++) uv.setX(i, 1 - uv.getX(i))
        const pane = mesh(interior, 'side view', geo, backing)
        pane.position.set(fit.hub[0] + 0.32, fit.hub[1] + 0.6, fit.hub[2] - 0.045)
        car.mirrors.push({ pane, backing })
      }
      if (!fit.bike) {
        hands = gloves(wheel)
        sleeves = createSleeves(interior, tilt, wheel, fit.hub[0], fit.hub[1] + 0.11, fit.hub[2] + 0.505)
        street = seatedDriver(interior, vec(fit.face), null, false, true)
        street.torso.visible = false
      }
      screen = instruments(interior, displays, id, () => map)
      car.loaded = true
      return car
    })
    return car.ready
  }
  // Cache the request at once, including during speculative first paint.
  load().catch(() => {})
  function update(speed, turn, brake, dt, boost, time, inside, charge, state, motion = true) {
    if (!car.loaded) return
    const moving = Math.abs(speed) > 0.035
    const live = !!state && !state.walk
    const body = root.position
    const heading = -root.rotation.y
    let distance = 0,
      curve = turn / (state?.vehicle?.turn || 5)
    if (last && live && moving) {
      const dx = body.x - last.x,
        dz = body.z - last.z,
        delta = Math.atan2(Math.sin(heading - last.a), Math.cos(heading - last.a))
      const mid = last.a + delta * 0.5
      // Only accumulate motion along the road. Respawning, orbiting or
      // switching vehicles must not count as kilometres of wheel rotation.
      if (Math.hypot(dx, dz) < Math.abs(speed) * dt * 2 + 0.3 && Math.abs(delta) < 0.45) {
        distance = dx * Math.sin(mid) - dz * Math.cos(mid)
        if (Math.abs(distance) > 0.001)
          curve = clamp(delta / distance, -0.64 / fit.wheelbase, 0.64 / fit.wheelbase)
      }
    }
    last = { x: body.x, z: body.z, a: heading }
    if (!live) curve = 0
    spinWheels(root, fit, curve, distance)
    if (fit.bike) {
      lean +=
        ((motion ? clamp(-Math.atan((speed * speed * curve) / 9.81), -0.39, 0.39) : 0) - lean) *
        (1 - Math.exp(-dt * 8))
      root.rotation.z = lean
      root.position.y += fit.radius * (1 - Math.cos(lean))
    }
    const steer = live ? clamp(turn, -1, 1) : 0
    steerColumn(wheel, fit, fit.bike ? Math.atan(curve * fit.wheelbase) / 0.41 : steer)
    tail.emissive.setHex(brake ? 0xff2030 : 0x860915)
    blink.forEach((m, i) =>
      m.emissive.setHex(motion && Math.sin(time * 9) * (i ? 1 : -1) > 0 ? (i ? 0x176aff : 0xff1425) : 0)
    )
    const make = live && state.driverRig
    if (driver) driver.torso.visible = false
    if (make) {
      if (!driver) driver = make(wheel.parent.parent, vec(fit.origin), false, false)
      driver.torso.visible = driver.ready
      driver.update(dt, steer, state.helmet !== false, state.outfit, wheel)
    }
    const light = live && !(make && driver?.ready)
    if (street) {
      street.torso.visible = light && !inside
      if (street.torso.visible) street.update(dt, turn, speed, state.helmet !== false)
      hands.visible = light
      sleeves(light, false, true)
    }
    if (inside) screen(speed, charge, dt, state)
  }
  return car
}
