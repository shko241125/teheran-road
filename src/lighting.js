import * as T from 'three'
export function lighting(scene) {
  const hemi = new T.HemisphereLight(0xffe7ff, 0x817599, 1.68)
  const sun = new T.DirectionalLight(0xffd1ac, 2.3)
  sun.position.set(-40, 55, -70)
  scene.add(hemi, sun)
  scene.fog = new T.FogExp2(0xd98c9f, 0.00235)
  return { hemi, sun }
}
