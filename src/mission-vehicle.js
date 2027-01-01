import * as T from 'three'
import { shuttle } from './models.js'
import { fittedVehicle } from './fitted-vehicle.js'
import { byModel, spinWheels } from './vehicle-fit.js'
import { canvasTexture } from './surface.js'

// The story owns the pose, markings and lamps. Its imported wheels consume
// signed travel instead of mission time, so a stopped shuttle stays stopped.
export function serviceVehicle(parent, key, color) {
  const vehicle = fittedVehicle(byModel[key])
  const { root, fit } = vehicle
  root.name = 'service ' + key
  root.visible = false
  vehicle.paint.color.setHex(color)
  parent.add(root)
  let previous
  return {
    root,
    ready: vehicle.ready,
    step(p) {
      root.visible = !!p && vehicle.loaded
      if (!root.visible) {
        previous = null
        return
      }
      const { x, z, a } = p
      if (previous) {
        const yaw = Math.atan2(Math.sin(a - previous.a), Math.cos(a - previous.a))
        const heading = previous.a + yaw * 0.5
        const travel = (x - previous.x) * Math.sin(heading) - (z - previous.z) * Math.cos(heading)
        if (Math.abs(travel) < 5) {
          const curve = Math.abs(travel) > 0.002 ? yaw / travel : Math.tan(p.steer || 0) / fit.wheelbase
          spinWheels(root, fit, Math.max(-0.2, Math.min(0.2, curve)), travel)
        }
      }
      previous = { x, z, a }
    },
  }
}

export function nightShuttle(scene) {
  const proxy = shuttle(scene)
  let bus
  return (p) => {
    if (p && !bus) {
      bus = serviceVehicle(scene, 'bus', 0x185ac4)
      bus.ready
        .then(() => {
          const map = canvasTexture(768, 110, (c, w, h) => {
            c.fillStyle = '#081221'
            c.fillRect(0, 0, w, h)
            c.font = '900 98px Arial'
            c.fillStyle = '#ffef66'
            c.fillText('219', 16, 90)
            c.font = 'bold 72px sans-serif'
            c.fillStyle = '#87ffeb'
            c.fillText('선릉 → 역삼', 230, 85, 515)
          })
          const led = new T.MeshBasicMaterial({ map })
          for (const [z, y, angle] of [
            [-5.615, 2.81, Math.PI],
            [5.83, 2.76, 0],
          ]) {
            const screen = new T.Mesh(new T.PlaneGeometry(1.97, 0.282), led)
            screen.position.set(0, y, z)
            screen.rotation.y = angle
            bus.root.add(screen)
          }
        })
        .catch(() => {})
    }
    bus?.step(p)
    proxy(bus?.root.visible ? null : p)
    if (p && bus?.root.visible) {
      bus.root.position.set(p.x, 0.022, p.z)
      bus.root.rotation.y = -p.a
    }
  }
}
