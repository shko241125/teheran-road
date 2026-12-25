import * as T from 'three'
import { box, mesh, bake, unlit } from './models.js'
import { reach } from './field.js'
import { clamp } from './sim.js'

// Gloved hands meet the rubber shoulders of a compact survey camera.
// Keep the hinged display and thumb button independent of the rigid case.
export function handCamera() {
  const casework = new T.Group()
  casework.name = 'Summer • field camera'
  const dark = 0x18232e,
    silver = 0xa7a9ac,
    metal = 0x566470,
    red = 0xe05538
  box(casework, 0, 0, 0, 0.18, 0.094, 0.049, dark, 0.009)
  box(casework, 0, 0.036, 0, 0.181, 0.019, 0.051, silver, 0.005)
  box(casework, -0.026, 0.046, 0, 0.049, 0.023, 0.044, dark, 0.006)
  box(casework, -0.026, 0.045, 0.022, 0.033, 0.015, 0.011, metal, 0.003)
  for (const side of [-1, 1]) {
    box(casework, side * 0.08, -0.005, -0.011, 0.028, 0.088, 0.063, 0x242b37, 0.008)
    for (let i = 0; i < 5; i++)
      box(casework, side * 0.092, 0.009 - 0.009 * i, -0.012, 0.005, 0.003, 0.034, metal, 0.001)
    box(casework, side * 0.079, -0.036, 0.018, 0.018, 0.009, 0.018, red, 0.002)
  }
  for (const [r, depth, z, col] of [
    [0.04, 0.015, -0.029, metal],
    [0.038, 0.032, -0.048, dark],
    [0.039, 0.005, -0.061, silver],
    [0.033, 0.012, -0.064, 0x173a42],
    [0.027, 0.002, -0.071, 0x0e1a28],
  ]) {
    mesh(
      casework,
      new T.CylinderGeometry(r, r, depth, 32),
      new T.MeshPhongMaterial({ color: col, shininess: 42 }),
      0,
      0,
      z
    ).rotation.x = Math.PI / 2
  }
  for (let i = 0; i < 3; i++)
    box(casework, 0.06, 0.015 - 0.015 * i, 0.026, 0.007, 0.008, 0.004, metal, 0.001)
  box(casework, -0.009, -0.003, 0.026, 0.118, 0.071, 0.009, 0x060c19, 0.004)
  box(casework, -0.009, -0.003, 0.031, 0.109, 0.063, 0.002, unlit(0x06757d))
  box(casework, -0.009, -0.017, 0.032, 0.086, 0.012, 0.002, unlit(0x0b5568))
  for (let s of [-1, 1]) {
    box(casework, -0.009 + s * 0.029, -0.003, 0.033, 0.002, 0.025, 0.001, unlit(0x96f8dc))
    box(casework, -0.009, 0.014 * s - 0.003, 0.033, 0.059, 0.002, 0.001, unlit(0x96f8dc))
  }
  const light = new T.MeshBasicMaterial({ color: 0xd1eb77 })
  box(casework, -0.009, 0, 0.034, 0.015, 0.006, 0.001, light)
  box(casework, 0.062, 0.026, 0.027, 0.008, 0.003, 0.003, light)
  bake(casework)
  const key = box(casework, 0.061, 0.049, 0, 0.026, 0.01, 0.023, red, 0.003)
  const goal = new T.Vector3(),
    pole = new T.Vector3()
  let lift = 1
  return function pose(actor, g, dt, motion) {
    casework.visible = g.stage === 9
    if (!casework.visible) return
    if (actor.body !== casework.parent) actor.body.add(casework)
    const p = g.summer
    const level = 1 - clamp(Math.abs(p.turn) / 0.86, 0, 1)
    lift += (level - lift) * (1 - Math.exp(-dt * 9))
    const press = p.phase === 'review' && p.time < 0.26 ? Math.sin((Math.PI * p.time) / 0.26) : 0
    light.color.set(p.near ? 0xa2ffde : 0xf5ad63)
    key.position.y = 0.049 - 0.004 * press
    const y = 0.295 + 0.306 * lift + (motion ? 0.004 * Math.sin(g.time * 3) : 0)
    const z = -0.359 - 0.059 * lift
    casework.position.set(0, y, z)
    casework.rotation.x = 0.13 * lift - 0.06
    actor.head.rotation.x += 0.132 * lift
    actor.head.rotation.y *= 0.42
    for (const arm of actor.sides) {
      const s = arm.s
      goal.set(s * 0.089, y - 0.005, z + 0.001)
      pole.set(s * 0.53, -1, 0.11)
      reach(arm, goal, pole)
      arm.hand.userData.grip(0.44, s === 1 ? 0.19 + 0.4 * press : 0.34)
    }
  }
}
