import * as T from 'three'

// Geometry is shared by every flight, seat, doorway and planter on site.
// Upload matrices immediately after completing a group. Keep independent
// culling bounds for the eastern terrace, street and western entrance.
export function fittings() {
  const cube = new T.BoxGeometry(),
    post = new T.CylinderGeometry(0.5, 0.5, 1, 16)
  const stone = new T.MeshLambertMaterial({ emissive: 0x241f21 })
  const bulb = new T.MeshBasicMaterial()
  const yAxis = new T.Vector3(0, 1, 0),
    q = new T.Vector3()
  const part = new T.Object3D()
  return function batch(parent, label) {
    const lists = [[], [], [], []]
    function push(c, round, lit) {
      part.updateMatrix()
      lists[(round ? 2 : 0) + (lit ? 1 : 0)].push([part.matrix.clone(), c])
    }
    function box(x, y, z, w, h, d, c, angle = 0, tilt = 0, lean = 0, light = false) {
      part.position.set(x, y, z)
      part.rotation.set(tilt, angle, lean, 'YXZ')
      part.scale.set(w, h, d)
      push(c, false, light)
    }
    function lit(x, y, z, w, h, d, c, r = 0, t = 0, l = 0) {
      box(x, y, z, w, h, d, c, r, t, l, true)
    }
    function rail(a, b, d, c, light = false) {
      q.set(b[0] - a[0], b[1] - a[1], b[2] - a[2])
      part.position.set(...a).addScaledVector(q, 0.5)
      part.scale.set(d, q.length() + 0.008, d)
      part.quaternion.setFromUnitVectors(yAxis, q.normalize())
      push(c, true, light)
    }
    function finish() {
      for (const [i, list] of lists.entries()) {
        if (!list.length) continue
        const mesh = new T.InstancedMesh(i & 2 ? post : cube, i & 1 ? bulb : stone, list.length)
        mesh.name = label + ' • ' + ['stone', 'lamps', 'rail', 'tube'][i]
        const ink = new T.Color()
        for (const [index, [m, c]] of list.entries()) {
          mesh.setMatrixAt(index, m)
          mesh.setColorAt(index, ink.set(c))
        }
        mesh.computeBoundingSphere()
        parent.add(mesh)
        list.length = 0
      }
    }
    return { box, lit, rail, finish }
  }
}
