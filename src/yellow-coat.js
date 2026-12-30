// Layla Salameh, OpenGame Game Character Database. Bundled only with
// this mission's performance. Source and terms in public/licenses/Characters.txt.
import * as T from 'three'
import packed from 'nightline:layla'
import { bar, mesh, oval, bake } from './models.js'

function canopy() {
  const umbrella = new T.Group()
  umbrella.name = 'Yellow umbrella'
  const gold = 0xfeba28
  const trim = new T.MeshStandardMaterial({ color: 0xffd252, metalness: 0.67, roughness: 0.26 })
  bar(umbrella, [0, -0.139, 0], [0, 1.075, 0], 0.009, trim)
  bar(umbrella, [0, -0.129, 0], [0, 0.078, 0], 0.018, 0x513427)
  oval(umbrella, 0, 1.04, 0, 0.027, 0.034, 0.027, trim)
  const panels = [gold, 0xffd649].map(
    (color) =>
      new T.MeshStandardMaterial({ color, side: T.DoubleSide, roughness: 0.55, emissive: 0x4c2602 })
  )
  for (let i = 0; i < 10; i++) {
    const p = [],
      faces = []
    const at = (u, v) => {
      const a = ((i + v) * Math.PI) / 5
      const r = 0.736 * u * (1 - 0.034 * Math.sin(v * Math.PI) * u)
      return [Math.cos(a) * r, 1.035 - 0.285 * u * u + 0.031 * u * Math.sin(v * Math.PI), Math.sin(a) * r]
    }
    for (let j = 0; j <= 10; j++)
      for (let k = 0; k <= 8; k++) {
        p.push(...at(j / 10, k / 8))
        const n = j * 9 + k
        if (j < 10 && k < 8) faces.push(n, n + 1, n + 9, n + 9, n + 1, n + 10)
      }
    const g = new T.BufferGeometry()
    g.setAttribute('position', new T.Float32BufferAttribute(p, 3))
    g.setIndex(faces)
    g.computeVertexNormals()
    mesh(umbrella, g, panels[i % 2])
    const rib = Array.from({ length: 9 }, (_, j) => new T.Vector3(...at(j / 8, 0)))
    mesh(umbrella, new T.TubeGeometry(new T.CatmullRomCurve3(rib), 12, 0.003, 5), trim)
    bar(umbrella, [0, 0.775, 0], at(0.53, 0), 0.003, trim)
    oval(umbrella, ...at(1, 0), 0.008, 0.013, 0.008, 0x684125)
  }
  bake(umbrella)
  return umbrella
}

export async function guardian() {
  const { parseCharacter } = await import('./cast-model.js')
  const buffer = await new Response(
    new Blob([packed]).stream().pipeThrough(new DecompressionStream('gzip'))
  ).arrayBuffer()
  const { scene: root } = await parseCharacter(buffer)
  root.name = 'Layla • Bori’s guardian'
  const bones = new Map(),
    rest = new Map()
  root.traverse((n) => {
    if (n.isBone) {
      bones.set(n.name.replace(/^mixamorig:?/, ''), n)
      rest.set(n, n.quaternion.clone())
    }
    if (n.isSkinnedMesh) n.frustumCulled = false
  })
  const canopyRoot = canopy()
  root.add(canopyRoot)
  const by = (name) => bones.get(name)
  const q = new T.Quaternion(),
    base = new T.Quaternion()
  const v = new T.Vector3(),
    to = new T.Vector3()
  // Reorient each link from the bind pose. Preserve the imported roll,
  // especially at the wrist, and solve in its parent's current frame.
  function aim(name, child, x, y, z) {
    const bone = by(name),
      bind = rest.get(bone)
    v.copy(by(child).position).normalize().applyQuaternion(bind)
    bone.parent.getWorldQuaternion(q).invert()
    to.set(x, y, z).normalize().applyQuaternion(base).applyQuaternion(q)
    bone.quaternion.setFromUnitVectors(v, to).multiply(bind)
  }
  function bend(name, angle) {
    const b = by(name)
    b.quaternion.copy(rest.get(b))
    b.rotateX(angle)
  }
  const grip = by('LeftHand')
  // Hand-local X runs from index to pinky, Y along the fingers.
  // Align the knuckles to the shaft and curl towards the palm (+Z).
  const gripFrame = new T.Quaternion().setFromRotationMatrix(
    new T.Matrix4().makeBasis(new T.Vector3(0, -1, 0), new T.Vector3(0, 0, 1), new T.Vector3(-1, 0, 0))
  )
  by('LeftHandThumb1').rotateZ(-0.43)
  by('LeftHandThumb2').rotateZ(-0.62)
  by('LeftHandThumb3').rotateZ(-0.52)
  for (const finger of ['Index', 'Middle', 'Ring', 'Pinky']) {
    for (let i = 1; i <= 3; i++) {
      const b = by('LeftHand' + finger + i)
      b.rotateX([0, 0.95, 1.12, 0.68][i])
    }
  }
  const hips = by('Hips'),
    home = hips.position.clone()
  // Keep the boots above the kerb while she steps forward on the left
  // and comes down on her right knee. The exported armature is Z-up.
  const legs = ['Left', 'Right'].map((side, i) => {
    const upper = side + 'UpLeg',
      shin = side + 'Leg',
      foot = side + 'Foot',
      toe = side + 'ToeBase'
    const local = (name) => root.worldToLocal(by(name).getWorldPosition(new T.Vector3()))
    const a = local(upper),
      b = local(shin),
      c = local(foot),
      d = local(toe)
    return {
      upper,
      shin,
      foot,
      toe,
      a,
      c,
      sole: d.sub(c).normalize(),
      left: i === 0,
      thigh: a.distanceTo(b),
      calf: b.distanceTo(c),
    }
  })
  const knee = new T.Vector3(),
    ankle = new T.Vector3(),
    dir = new T.Vector3()
  function kneel(u) {
    hips.position.copy(home)
    hips.position.y += 0.082 * u
    hips.position.z += 0.442 * u
    for (const { upper, shin, foot, toe, a, c, sole, left, thigh, calf } of legs) {
      ankle.copy(c).sub(a)
      ankle.x += (left ? 0.153 : -0.084) * u
      ankle.z += ((left ? 0.465 : -0.26) - 0.081) * u
      ankle.y += (0.435 + (left ? 0 : 0.067)) * u + 0.055 * Math.sin(u * Math.PI)
      const distance = Math.min(thigh + calf, ankle.length())
      const base = (distance ** 2 + thigh ** 2 - calf ** 2) / (2 * distance)
      dir.copy(ankle).normalize()
      knee.set(left ? 0.27 : -0.084, 0, 1)
      knee
        .addScaledVector(dir, -knee.dot(dir))
        .setLength(Math.sqrt(Math.max(0, thigh ** 2 - base ** 2)))
        .addScaledVector(dir, base)
      aim(upper, shin, knee.x, knee.y, knee.z)
      ankle.sub(knee)
      aim(shin, foot, ankle.x, ankle.y, ankle.z)
      dir
        .set(left ? 0.28 : -0.12, left ? -0.83 : -1, left ? 1 : 0.12)
        .normalize()
        .lerp(sole, 1 - u)
      aim(foot, toe, dir.x, dir.y, dir.z)
    }
  }
  const palm = new T.Quaternion(),
    right = by('RightHand'),
    sideways = new T.Vector3(1, 0, 0)
  function pose(t, u) {
    root.getWorldQuaternion(base)
    kneel(u)
    const breath = 0.012 * Math.sin(t * 3)
    bend('Spine', 0.08 + 0.3 * u + breath)
    bend('Spine1', 0.1 * u)
    bend('Spine2', 0.05 * u)
    bend('Neck', 0.061 + 0.15 * u)
    bend('Head', 0.048 + 0.11 * u + breath)
    by('Head').rotateY(0.12 * Math.sin(t * 1.6))
    aim('LeftArm', 'LeftForeArm', 0.31, -0.94, -0.07)
    aim('LeftForeArm', 'LeftHand', 0.04, 0.35, 0.92)
    canopyRoot.rotation.set(-0.13 + 0.045 * u, 0, 0.135 + 0.025 * Math.sin(1.7 * t))
    grip.parent.getWorldQuaternion(q).invert()
    grip.quaternion.copy(q).multiply(base).multiply(canopyRoot.quaternion).multiply(gripFrame)
    aim('RightArm', 'RightForeArm', -0.24 + 0.37 * u, -1 + 0.44 * u, 0.08 + 0.82 * u)
    aim('RightForeArm', 'RightHand', 0.04 + 0.28 * u, -0.9 + 0.87 * u, 0.42 + 0.55 * u)
    aim(
      'RightHand',
      'RightHandMiddle1',
      0.09,
      -0.84 + 0.44 * u + 0.115 * u * Math.sin(t * 5),
      0.43 + 0.53 * u
    )
    // Stroke with the palm facing down rather than the edge of the hand.
    palm.setFromAxisAngle(sideways, 1.85 + 0.115 * Math.sin(t * 5))
    right.parent.getWorldQuaternion(q).invert()
    right.quaternion.slerp(q.multiply(base).multiply(palm), u * u)
    v.set(0.009, 0.097, 0.038)
    grip.localToWorld(v)
    canopyRoot.position.copy(root.worldToLocal(v))
  }
  pose(0, 0)
  return { root, pose, bones }
}
