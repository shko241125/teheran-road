import * as T from 'three'
import { gloved } from '../src/gloves.js'
import { bone } from '../src/gear-bend.js'
import { earpiece, callGesture } from '../src/ear-contact.js'
import { writeFileSync } from 'node:fs'

// Use the production glove's skin weights and both sets of arm dimensions.
// The contact target is the centre of the outer face of each receiver.
// Signed distance is measured only on vertices over that receiver.
export function earStudy(place = earpiece, hz = 15) {
  const studies = []
  const p = new T.Vector3(),
    goal = p.clone(),
    normal = p.clone(),
    down = p.clone().set(0, -1, 0),
    relative = new T.Matrix4()
  for (const climb of [false, true])
    for (const helmet of [false, true])
      for (const kind of ['call', 'choice']) {
        const root = new T.Group(),
          head = bone(root, 0, 0.644, -0.014)
        const shoulder = climb ? bone(root, 0.17, 0.414, 0.003) : bone(root, 0.171, 289 * 0.001398, 0.005)
        const elbow = bone(shoulder, 0, climb ? -0.268 : -0.263, 0)
        const hand = bone(elbow, 0, climb ? -0.237 : -0.227, 0)
        gloved(hand, 1)
        const sleeve = { shoulder, elbow, hand },
          glove = hand.getObjectByName('Right glove')
        const { skinIndex: ids } = glove.geometry.attributes
        const pad = new Uint8Array(ids.count)
        for (let i = 0; i < ids.count; i++) {
          const digit = Math.max(ids.getX(i), ids.getY(i))
          if (digit >= 2 && digit <= 3) pad[i] = 1
        }
        if (helmet) goal.set(124.5, 3, -5)
        else goal.set(98, -18, -2)
        const stats = {
          kind,
          climb,
          helmet,
          frames: 0,
          pressed: 0,
          padMean: 0,
          padMax: 0,
          minGap: Infinity,
          wrist: 0,
          bend: 0,
          stepDeg: 0,
          vertices: ids.count,
        }
        const prev = new T.Quaternion()
        for (let k = 0; k <= Math.floor(6.98 * hz); k++) {
          const t = k / hz
          const cue = callGesture(t)
          const active = kind === 'call' ? cue.active : 1
          if (kind === 'choice') head.rotation.set(0.018, -0.281 + 0.072 * Math.sin(1.9 * t), -0.114)
          else head.rotation.set(cue.pitch, cue.yaw, cue.lean)
          place(sleeve, head, helmet, active, kind)
          root.updateMatrixWorld(true)
          relative.copy(head.matrixWorld).invert().multiply(glove.matrixWorld)
          let padGap = Infinity
          for (let i = 0; i < ids.count; i++) {
            glove.getVertexPosition(i, p).applyMatrix4(relative).multiplyScalar(1000).sub(goal)
            if (pad[i]) padGap = Math.min(padGap, p.lengthSq())
            if (p.y * p.y + p.z * p.z < (helmet ? 15 : 5) ** 2) stats.minGap = Math.min(stats.minGap, p.x)
          }
          if (active === 1) {
            stats.padMean += Math.sqrt(padGap)
            stats.padMax = Math.max(stats.padMax, Math.sqrt(padGap))
            stats.pressed++
          }
          const degrees = (q) => (normal.copy(down).applyQuaternion(q).angleTo(down) * 180) / Math.PI
          stats.wrist = Math.max(stats.wrist, degrees(hand.quaternion))
          stats.bend = Math.max(stats.bend, degrees(elbow.quaternion))
          if (k) stats.stepDeg = Math.max(stats.stepDeg, (prev.angleTo(elbow.quaternion) * 180) / Math.PI)
          prev.copy(elbow.quaternion)
          stats.frames++
        }
        stats.padMean /= stats.pressed
        studies.push(stats)
      }
  return studies
}
if (process.argv.includes('--ear-report')) {
  const data = earStudy(earpiece, 60)
  writeFileSync('docs/simulation/receiver32.json', JSON.stringify(data, null, 2) + '\n')
  console.table(data)
}
