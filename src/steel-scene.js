import * as T from 'three'
import { garden } from './steel-garden.js'
import { interior } from './steel-interior.js'
import { signs } from './steel-type.js'
import { paving } from './steel-stone.js'
import { makeTank } from './steel-water.js'
import { steelGlass } from './steel-glass.js'
import { hallPoint, atriumYaw, columns, entryHalf, seats, shear, innerWidth } from './steel-plan.js'
import { hallView } from './steel-view.js'

// Racks share a box mesh and a pair of materials. Keep roof, approach and
// lobby in independent bounds, so entering the hall need not draw its roof.
function batch(parent, name) {
  const boxes = [],
    lamps = []
  const object = new T.Object3D()
  function add(x, y, z, w, h, d, c, angle = 0, lean = 0, tilt = 0, light = false) {
    object.position.set(x, y, z)
    object.rotation.set(lean, angle, tilt, 'YXZ')
    object.scale.set(w, h, d)
    object.updateMatrix()
    ;(light ? lamps : boxes).push([object.matrix.clone(), c])
  }
  function bright(x, y, z, w, h, d, c, angle = 0, lean = 0, tilt = 0) {
    add(x, y, z, w, h, d, c, angle, lean, tilt, true)
  }
  function finish(geometry, plain, luminous) {
    for (const list of [boxes, lamps]) {
      if (!list.length) continue
      const mesh = new T.InstancedMesh(geometry, list === boxes ? plain : luminous, list.length)
      for (let i = 0; i < list.length; i++) {
        mesh.setMatrixAt(i, list[i][0])
        mesh.setColorAt(i, new T.Color(list[i][1]))
      }
      mesh.name = name + (list === boxes ? ' • steel' : ' • lights')
      parent.add(mesh)
    }
  }
  return { add, bright, finish }
}

function crowns({ add, bright }) {
  // The core fins on the inner shoulder carry the aerial above the east
  // crown. Build narrow walkways, ventilators and shaded rooftop panels.
  for (const east of [true, false]) {
    const x = east ? -33.41 : -24,
      z = east ? 1870 : 1794,
      h = east ? 136 : 91.25
    const w = east ? 41.4 : 51,
      d = east ? 33 : 32
    const a = east ? -0.0036 : 0.029
    const at = (u, y, v, b, t, l, c) => add(x + u, y + h, z + v, b, t, l, c, a)
    at(0, 1.32, 0, w, 2.64, d, 0x4c6067)
    at(0, 2.76, 0, w + 0.7, 0.28, d + 0.6, 0xbac2ba)
    for (const s of [-1, 1]) {
      for (let j = -2; j <= 2; j++) {
        at(8 * s, 3.24, j * 5.66, 7.6, 0.96, 4.37, 0x77828a)
        at(8 * s, 3.76, j * 5.66, 7.35, 0.12, 4.16, 0x39454e)
      }
      for (let i = 0; i < 9; i++) at(s * w * 0.503, 0.22 + i * 0.255, 0, 0.16, 0.094, d, 0x91a6aa)
      bright(x + w * 0.485 * s, h + 3.14, z + d * 0.485 * s, 0.32, 0.36, 0.32, 0xf65433)
    }
    if (!east) {
      at(9.2, 5.38, 0, 51, 0.39, 34, 0x657582)
      for (let i = -3; i <= 3; i++) {
        at(9.2, 5.03, 5.18 * i, 50, 0.38, 0.29, 0x9aa7ae)
        for (const u of [-11, 26]) at(u, 3.54, 5.18 * i, 0.35, 3.15, 0.35, 0x697c81)
      }
      for (let j = -6; j <= 6; j++) at(10.1, 5.63, 2.4 * j, 45, 0.19, 2.244, 0x7b9ba2)
      for (const s of [-1, 1]) at(8, 4.7, 16.8 * s, 53, 1.3, 0.17, 0xc1cece)
    } else {
      at(0, 5.34, 0, 20, 4.95, 8.18, 0x3a4b55)
      at(0, 7.97, 0, 22, 0.42, 10, 0xa9b9b8)
    }
  }
  // Thin southeast service spine. Run it down to the atrium roof.
  for (const sign of [-1, 1]) {
    const x = -8.34 + sign * 1.41
    add(x, 82.33, 1846.04, 0.48, 119, 1.66, 0x849da5)
    add(x, 88.3, 1845.51, 0.21, 131.1, 0.56, 0xd1dedb)
    bright(x, 154, 1845.51, 0.29, 0.4, 0.3, 0xf26352)
  }
  add(-8.34, 88.16, 1845.83, 2.71, 130.47, 1.16, 0x28505a)
  for (let j = 0; j < 9; j++) {
    const y = 134 + j * 2.45
    add(-8.34, y, 1845.12, 3.66, 0.19, 1.49, 0xa9bec3)
    if (j > 1) add(-8.34, y + 0.93, 1845.09, 0.72, 1.49, 1.68, 0xa9c4c6)
  }
  add(-8.11, 157.38, 1845.73, 0.12, 8.75, 0.12, 0xb7c7c4)
  bright(-8.11, 161.83, 1845.73, 0.27, 0.35, 0.27, 0xff3e36)
  // A raised band of rooflights connects the two cores above the passage.
  add(-32, 23.51, 1841, 49, 1.38, 12.3, 0x60858b)
  for (let i = 0; i < 17; i++) {
    add(-56 + 3 * i, 24.33, 1841, 0.17, 0.28, 12.42, 0xbed7db)
    if (i % 4 === 0) add(-56 + 3 * i, 11.79, 1842.6, 0.9, 23.64, 0.9, 0x768785)
  }
}

function frontage({ add, bright }) {
  const trim = 0xbbcccf,
    blue = 0x324759,
    chrome = 0x8ba1a4
  add(0, 4.55, -1.86, 24.34, 0.31, 4.75, blue)
  add(0, 4.78, -1.86, 24.31, 0.18, 4.73, trim)
  add(0, 4.38, -4.19, 24.14, 0.13, 0.16, chrome)
  bright(0, 4.31, -4.04, 23.77, 0.047, 0.068, 0xffdb9e)
  for (const u of columns) {
    add(u, 2.23, -3.61, 0.29, 4.46, 0.29, chrome)
    add(u, 0.21, -3.61, 0.4, 0.42, 0.4, blue)
    add(u, 4.17, -2.06, 0.154, 0.3, 4.46, trim)
  }
  for (let i = -11; i <= 11; i++) {
    add(i, 4.358, -2.13, 0.057, 0.19, 4.1, 0x96a09b)
    if (i % 2) bright(i, 4.224, -2.13, 0.053, 0.063, 3.71, 0xffdab2)
  }
  const lamp = 0xfdd196
  for (const s of [-1, 1]) {
    const u = 6.6 * s
    add(u, 0.42, -6.68, 0.24, 0.84, 0.24, blue)
    bright(u, 0.771, -6.68, 0.27, 0.1, 0.27, lamp)
    add(s * entryHalf, 1.93, 0, 0.125, 3.86, 0.32, chrome)
    add(s * 2.59, 1.74, 0.02, 0.064, 3.33, 0.3, 0x627880)
    add(s * 2.59, 1.3, -0.178, 0.057, 0.78, 0.07, 0xf5ddbc)
    add(s * 7.1, 0.16, -0.096, 9.69, 0.32, 0.19, blue)
    for (let j = 0; j <= 3; j++) {
      const x = s * (3 + j * 3)
      add(x, 11.46, 0.17, 0.148, 22.91, 0.23, chrome)
      add(x, 11.46, 0.41, 0.048, 22.91, 0.23, 0x394e5a)
    }
  }
  add(0, 3.93, -0.036, 24, 0.21, 0.224, chrome)
  add(0, 3.97, -0.13, 5.72, 0.37, 0.32, blue)
  for (const s of [-1, 1]) {
    add(4.57 * s, 1.708, -0.18, 1.168, 1.95, 0.096, chrome)
    bright(4.57 * s, 0.729, -0.186, 1.102, 0.023, 0.068, 0x92d2d2)
  }
  bright(0, 3.734, -0.06, 5.92, 0.031, 0.213, lamp)
  // Glazed areas above 4 m are held clear by transverse steel trusses.
  for (let j = 0; j <= 6; j++) {
    const y = 4.8 + j * 2.94
    add(0, y, 0.21, 24, 0.112, 0.17, trim)
    add(0, y, 0.788, 24, 0.105, 0.128, chrome)
    for (let i = -5; i <= 5; i++) {
      add(i * 2.28, y, 0.463, 0.058, 0.064, 0.87, trim, 0.39 * (i % 2 ? -1 : 1))
    }
  }
}

function furnish({ add, bright }) {
  const white = 0xdce0dc,
    dark = 0x24343d,
    trim = 0x718795
  // Distant closing wall and shadowed mezzanine.
  add(0, 11.31, 27.73, 23.34, 22.64, 0.26, 0x506678)
  add(0, 2.18, 27.47, 23.32, 4.36, 0.28, 0x334650)
  for (let j = -4; j <= 4; j++) {
    add(j * 2.566, 2, 27.28, 2.51, 4, 0.114, 0x50636b)
    bright(j * 2.566, 3.34, 27.183, 2.35, 0.032, 0.047, 0xffce89)
    add(j * 2.566, 12.94, 27.28, 0.1, 18.9, 0.4, trim)
  }
  // Two banks of brushed elevator doors around the route map. The side
  // piers break the reflected lines rather than repeating the same bay.
  add(0, 1.856, 27.153, 5.89, 2.82, 0.17, 0x171f27)
  bright(0, 0.427, 27.16, 5.991, 0.032, 0.12, 0x85dfde)
  for (const s of [-1, 1]) {
    const x = s * 7.31
    add(x, 1.72, 27.176, 3.36, 3.44, 0.124, dark)
    for (const k of [-1, 1]) {
      add(x + 0.613 * k, 1.306, 27.064, 1.2, 2.612, 0.067, 0x9eaba5)
      add(x + 1.314 * k, 1.347, 27.095, 0.158, 2.694, 0.185, 0x435665)
      add(x + 1.44 * k, 1.338, 27.052, 0.061, 2.676, 0.063, 0xb4a798)
      bright(x + 1.415 * k, 1.322, 27.011, 0.032, 2.644, 0.042, 0xffe5b1)
    }
    add(x, 2.67, 27.077, 2.782, 0.094, 0.087, 0x586a6f)
    add(x, 3.01, 27.111, 2.76, 0.514, 0.128, 0x14242c)
    add(x - s * 1.755, 1.32, 27.127, 0.157, 0.47, 0.084, 0x131c24)
    for (let j = 0; j < 2; j++)
      bright(x - s * 1.755, 1.284 + j * 0.095, 27.073, 0.054, 0.041, 0.025, j ? 0xaff2ef : 0xe8bd7a)
    // A finned bronze wall catches the amber downlights.
    for (const offset of [3.403, 9.557]) {
      for (let k = 0; k < 10; k++) {
        const u = s * (offset + k * 0.158)
        add(u, 1.862, 27.134, 0.078, 3.61, 0.133, k % 3 ? 0x886545 : 0xb7986b)
        if (k === 0 || k === 9) bright(u, 1.89, 27.046, 0.014, 3.11, 0.022, 0xf2c789)
      }
    }
  }
  // Stepped shadow gaps and metal lintels line four gallery floors.
  for (let j = 0; j < 4; j++) {
    const y = 4.314 + j * 4.54
    add(0, y, 26.254, 23.12, 0.592, 2.117, 0x9da7a6)
    add(0, y - 0.116, 25.154, 23.12, 0.167, 0.088, dark)
    bright(0, y - 0.224, 25.148, 22.37, 0.043, 0.067, 0xffd082)
    add(0, y + 1.319, 25.187, 22.991, 0.052, 0.081, 0x223945)
    for (let i = -8; i <= 8; i++) add(i * 1.349, y + 0.814, 25.211, 0.038, 1.02, 0.047, 0xacc2c7)
    for (let i = -4; i <= 4; i++) {
      const x = i * 2.466
      add(x, y + 2.28, 27.08, 2.381, 3.883, 0.087, 0x184455)
      add(x + 1.21, y + 2.28, 27.021, 0.082, 3.89, 0.154, 0x87a4ad)
      bright(x, y + 3.647, 26.973, 2.189, 0.059, 0.042, (i + j) % 3 === 0 ? 0xffd97a : 0x709ba1)
    }
  }
  // Elevated passage, opening over the cylindrical tank.
  add(0, 5.21, 20.92, 23.27, 0.57, 4.1, white)
  add(0, 5.48, 18.82, 23.3, 0.23, 0.13, trim)
  add(0, 6.36, 18.83, 23.3, 0.061, 0.077, 0x203b48)
  for (let i = 0; i < 21; i++) add(-11.4 + i * 1.14, 5.94, 18.83, 0.044, 0.919, 0.056, dark)
  bright(0, 4.91, 19, 23, 0.045, 0.088, 0xffedc1)
  for (const s of [-1, 1]) {
    const x = s * (innerWidth + 0.12)
    add(x, 11.29, 13.82, 0.18, 22.58, 27.64, 0x374954)
    for (let j = 0; j < 9; j++) {
      const z = 1.83 + 3 * j
      add(x - s * 0.133, 2.02, z, 0.083, 3.94, 2.938, j % 4 ? 0x6d645c : 0x172f35)
      add(x - s * 0.207, 1.928, z, 0.085, 3.8, 0.043, 0xa08b62)
      add(x - s * 0.11, 14, z, 0.063, 16.6, 0.15, 0x9db3ba)
      if (j % 2 === 0) {
        add(x - s * 0.24, 11.27, z, 0.56, 22.54, 0.74, dark)
        bright(x - s * 0.54, 2.5, z, 0.054, 3.21, 0.098, 0xffd79e)
      }
    }
    for (let j = 0; j < 4; j++) {
      const y = 4.3 + j * 4.54
      add(x - s * 0.724, y, 13.87, 1.64, 0.62, 27.92, 0x9b9d9a)
      add(x - s * 1.47, y + 1.28, 13.87, 0.088, 0.065, 27.92, dark)
      bright(x - s * 1.53, y - 0.08, 13.87, 0.1, 0.054, 27.92, 0xffe6b7)
      for (let i = 0; i < 16; i++) add(x - s * 1.47, y + 0.731, 0.9 + i * 1.73, 0.065, 1.125, 0.072, trim)
    }
    for (let i = 0; i < 6; i++) {
      const z = 4.7 + i * 4.1
      bright(x - s * 0.161, 15.2, z, 0.152, 12.79, 1.26, 0x326476)
    }
  }
  // Long roof lights and the diagonal space frame above them.
  add(0, 22.62, 14, 23.42, 0.084, 28, 0x78a1a6)
  for (let j = 0; j < 12; j++) {
    const z = j * 2.45
    add(0, 22.2, z, 23.6, 0.17, 0.19, dark)
    add(0, 21.41, z, 23.6, 0.15, 0.146, trim)
    for (let k = -5; k <= 5; k++)
      add(k * 1.89, 21.81, z, 2.07, 0.106, 0.132, trim, 0, 0, k % 2 ? 0.41 : -0.41)
    if (j % 2) bright(0, 22.44, z + 0.88, 22.6, 0.097, 0.521, 0xdeeffb)
  }
  for (let j = -6; j <= 6; j++) add(j * 1.75, 21.98, 13.96, 0.144, 0.3, 28, trim)
  for (const [u, d, w, l] of seats) {
    const horizontal = w > l,
      span = Math.max(w, l),
      width = Math.min(w, l)
    const seat = (a, h, b, x, y, z, tone, lit = false) =>
      (lit ? bright : add)(
        u + (horizontal ? b : a),
        h,
        d + (horizontal ? a : b),
        horizontal ? z : x,
        y,
        horizontal ? x : z,
        tone
      )
    seat(0, 0.407, 0, width * 0.964, 0.113, span * 0.987, dark)
    for (const sign of [-1, 1]) {
      seat(0, 0.202, span * 0.346 * sign, width * 0.803, 0.404, 0.159, 0x263a45)
      seat(0, 0.046, span * 0.346 * sign, width * 0.85, 0.09, 0.245, 0x263341)
      seat(sign * width * 0.389, 0.359, 0, 0.028, 0.018, span * 0.916, 0xf6c677, true)
      seat(sign * width * 0.458, 0.433, 0, 0.041, 0.039, span, 0xbbb6a9)
    }
    const timber = [0x95623f, 0xad7546, 0xb38358, 0x825238, 0x996441]
    for (let i = -5; i <= 5; i++) {
      const dx = width * 0.09 * i
      seat(dx, 0.494, 0, width * 0.079, 0.078, span, timber[(i + 5) % 5])
      seat(dx, 0.538, 0, width * 0.067, 0.012, span - 0.022, timber[(i + 7) % 5])
      for (const side of [-1, 1]) seat(dx, 0.545, side * span * 0.45, 0.013, 0.005, 0.013, 0x211a17)
    }
  }
}

// Build ahead of the player while the original distant shell is still in
// view. At most one new shader variant per frame. A direct visit can
// materialise the room immediately and use ordinary visible compilation.
export function steelScene(group, buildings, renderer, scene, camera) {
  const shell = group.children[0]
  if (!shell) return Object.assign(() => {}, { view: () => null })
  const { mat, doors } = steelGlass(shell.material, buildings)
  const [x, z] = hallPoint(0, 0)
  const frame = new T.Group(),
    outer = new T.Group(),
    inside = new T.Group(),
    roof = new T.Group()
  frame.position.set(x, 0, z)
  frame.rotation.y = atriumYaw
  frame.add(outer, inside)
  inside.matrixAutoUpdate = false
  inside.matrix.elements[8] = -shear
  inside.matrixWorldNeedsUpdate = true
  const clock = { value: 0 }
  const room = { group, actor: null, sealed: false }
  const lights = new T.Scene()
  lights.fog = scene.fog
  lights.children.push(...scene.children.filter((node) => node.isLight))
  let mirror,
    urgent = false,
    tank,
    ready = false
  const compiled = new Set()
  const clip = new T.Vector4()
  function preview(node, wet) {
    // First use still resolves uniforms, attributes, buffers and textures.
    // Scissor to one pixel BEFORE the normal frame clears the canvas.
    // Restoring the render target also restores its own clipping region.
    const prev = renderer.getRenderTarget()
    const test = renderer.getScissorTest()
    const cull = node.frustumCulled
    renderer.getScissor(clip)
    try {
      if (wet) renderer.setRenderTarget(mirror)
      else {
        renderer.setScissor(0, 0, 1, 1)
        renderer.setScissorTest(true)
      }
      node.frustumCulled = false
      lights.children.push(node)
      renderer.render(lights, camera)
    } finally {
      lights.children.pop()
      node.frustumCulled = cull
      if (wet) renderer.setRenderTarget(prev)
      else {
        renderer.setScissor(clip)
        renderer.setScissorTest(test)
      }
    }
  }
  function* warm(layout, level) {
    if (urgent) return
    const queue = []
    layout.traverse((obj) => {
      if (obj.isMesh && !compiled.has(obj.material)) {
        compiled.add(obj.material)
        queue.push(obj)
      }
    })
    for (const node of queue) {
      if (urgent) return
      renderer.compile(node, camera, lights)
      yield 'day'
      if (urgent) return
      if (level) {
        mirror ??= new T.WebGLRenderTarget(1, 1)
        const prev = renderer.getRenderTarget()
        try {
          renderer.setRenderTarget(mirror)
          renderer.compile(node, camera, lights)
        } finally {
          renderer.setRenderTarget(prev)
        }
        yield 'wet'
      }
    }
    // The lite renderer has no reflection pass. A forced first draw on
    // throttled portrait devices cost more than waiting for visibility.
    if (!level) return
    for (const node of queue) {
      if (urgent) return
      preview(node, false)
      yield 'main pixel'
      if (urgent) return
      yield 'settle'
      if (urgent) return
      preview(node, true)
      yield 'mirror pixel'
      if (urgent) return
      yield 'settle'
    }
  }
  function* assemble(level) {
    yield* warm(new T.Mesh(shell.geometry, mat), level)
    shell.material = mat
    const cube = new T.BoxGeometry(),
      steel = new T.MeshLambertMaterial({ color: 0xffffff, emissive: 0x20252d })
    const light = new T.MeshBasicMaterial()
    for (const [g, name, f] of [
      [roof, 'Cornices', crowns],
      [outer, 'Entrance', frontage],
      [inside, 'Mezzanine', furnish],
    ]) {
      const b = batch(g, name)
      f(b)
      b.finish(cube, steel, light)
      yield name
      if (g === roof) {
        yield* warm(g, level)
        group.add(g)
      }
    }
    const pane = (x, y, w, h) => {
      const geo = new T.PlaneGeometry(w, h)
      const pos = geo.attributes.position
      for (let i = 0; i < pos.count; i++)
        geo.attributes.uv.setXY(i, (x + pos.getX(i)) / 24 + 0.5, (y + pos.getY(i)) / 22.8)
      const mesh = new T.Mesh(geo, doors)
      mesh.position.set(x, y, -0.122)
      outer.add(mesh)
    }
    pane(0, 13.35, 24, 18.9)
    for (let side of [-1, 1]) pane(side * (12 + entryHalf) * 0.5, 1.95, 12 - entryHalf, 3.9)

    yield* signs(outer, inside, renderer)
    yield 'type'
    garden(inside)
    yield 'leaves'
    interior(inside, clock)
    paving(inside, outer, clock)
    yield 'surfaces'
    tank = makeTank(frame, clock)
    yield 'shoals'
    yield* warm(frame, level)
    mirror?.dispose()
    compiled.clear()
    group.add(frame)
    group.userData.open = true
  }
  let work
  function tick(cx, cz, quality, t, motion) {
    const d = Math.hypot(cx - x, cz - z)
    if (!ready) {
      urgent = d < (quality ? 318 : 214)
      work ??= assemble(quality)
      do {
        const item = work.next()
        ready = item.done
        group.userData.phase = item.value
      } while (urgent && !ready)
      if (ready) work = null
    }
    roof.visible = d < (quality ? 473 : 337)
    outer.visible = ready && d < (quality ? 310 : 198)
    inside.visible = ready && d < (quality ? 167 : 113)
    mat.uniforms.openHall.value = inside.visible ? 1 : 0
    if (tank) tank.visible = inside.visible
    if (motion && inside.visible) clock.value = t
  }
  tick.view = (camera, actor) => {
    const state = inside.visible && hallView(camera)
    if (!state) return null
    room.actor = actor
    room.sealed = state === 2
    if (room.sealed) roof.visible = false
    return room
  }
  return tick
}
