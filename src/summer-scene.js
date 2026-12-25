import * as T from 'three'
import { clamp } from './sim.js'
import { handCamera } from './summer-rig.js'
import { shoulderAngle, orbitPoint, orbitAngle, cameraRadius, lightHeight, lightAt } from './summer.js'
import { atriumYaw } from './steel-plan.js'
import { inkPlate } from './summer-prints.js'

// At the plane through the aquarium axis. The postcard is a centre crop
// from the same position, with a fixed pixel size even on a narrow phone.
export const printWidth = 696,
  printHeight = 278,
  frameWidth = 5.02
const fov = (h) => (360 / Math.PI) * Math.atan((0.5 * h) / cameraRadius)
function snapshot(renderer, scene, camera, image) {
  const w = image.width,
    h = image.height
  const data = new Uint8Array(w * h * 4)
  const film = new T.WebGLRenderTarget(w, h, { colorSpace: T.SRGBColorSpace, samples: 2 })
  const lens = camera.clone()
  lens.aspect = w / h
  lens.fov = fov(frameWidth / lens.aspect)
  lens.updateProjectionMatrix()
  const prev = renderer.getRenderTarget()
  try {
    renderer.setRenderTarget(film)
    renderer.render(scene, lens)
  } finally {
    renderer.setRenderTarget(prev)
  }
  return renderer
    .readRenderTargetPixelsAsync(film, 0, 0, w, h, data)
    .then(() => {
      const pen = image.getContext('2d')
      const copy = pen.createImageData(w, h)
      for (let k = 0; k < h; k++)
        copy.data.set(data.subarray(k * w * 4, (k + 1) * w * 4), (h - 1 - k) * w * 4)
      pen.putImageData(copy, 0, 0)
      image.dataset.kind = 'print'
    })
    .finally(() => film.dispose())
}
export function summerScene(group, scene, renderer) {
  const hold = handCamera()
  const art = new T.Group()
  art.name = 'Summer • glass negatives'
  group.add(art)
  const sheets = []
  const [x, z] = orbitPoint(0, 0)
  const flat = new T.PlaneGeometry(3.18, 1.908, 20, 2)
  // Each fraction of the drawing still follows its own internal focal plane.
  // Its light appears on the *front* glass. Test depth at the cylinder entry,
  // keeping x/y/w unchanged for perspective-correct ink, so a fish can move
  // behind a line but a near shoulder always blocks it.
  function glassInk(shader) {
    shader.uniforms.tankAxis = { value: new T.Vector2(x, z) }
    shader.vertexShader =
      'uniform vec2 tankAxis;\n' +
      shader.vertexShader.replace(
        '#include <project_vertex>',
        `
      #include <project_vertex>
      vec2 origin = cameraPosition.xz - tankAxis;
      vec2 ray = (modelMatrix * vec4(transformed,1.)).xz - cameraPosition.xz;
      float a = dot(ray,ray);
      float b = dot(origin,ray);
      float c = dot(origin,origin) - 4.;
      float d = b*b-a*c;
      if(a>.0001 && d>0. && c>0.) {
        float hit = (-b-sqrt(d))/a;
        if(hit>0. && hit<1.) {
          vec4 film = projectionMatrix * vec4(mvPosition.xyz*hit,1.);
          gl_Position.z = film.z * gl_Position.w / film.w;
        }
      }
    `
      )
  }
  for (const side of [-1, 1]) {
    const m = new T.Mesh(
      flat,
      new T.MeshBasicMaterial({
        side: T.DoubleSide,
        transparent: true,
        forceSinglePass: true,
        depthWrite: false,
        depthTest: true,
        toneMapped: false,
        fog: false,
      })
    )
    m.material.onBeforeCompile = glassInk
    m.renderOrder = 9 + side
    m.name = side > 0 ? 'Summer • amber' : 'Summer • sea'
    sheets.push(m)
    art.add(m)
  }
  const negatives = new Map()
  const tablet = matchMedia(
    '(min-aspect-ratio:9/10) and (max-aspect-ratio:3/2) and (min-height:601px) and (pointer:coarse)'
  )
  let span
  function frame(camera, g, pose, actor, dt, motion) {
    hold(actor, g, dt, motion)
    art.visible = g.stage === 9
    if (!art.visible) return
    const p = g.summer
    const [cx, cz] = orbitPoint(
      p.phase === 'review' ? p.angle : orbitAngle(pose.x, pose.z) + shoulderAngle,
      cameraRadius
    )
    camera.position.set(cx, lightHeight, cz)
    camera.lookAt(x, lightHeight, z)
    const wide = Math.max(5.23 * camera.aspect, tablet.matches ? 8.92 : 5.84)
    if (span !== wide)
      document.querySelector('#lens').style.setProperty('--printWidth', (100 * frameWidth) / wide + 'vw')
    span = wide
    camera.fov = fov(wide / camera.aspect)
    const a = p.target
    for (let j = 0; j < 2; j++) {
      const unit = sheets[j]
      const id = p.index * 2 + j
      if (!negatives.has(id)) negatives.set(id, inkPlate(p.index, j === 1))
      unit.material.map = negatives.get(id)
      unit.material.opacity = 0.14 + 0.85 * clamp((Math.cos(p.delta) + 0.15) / 0.84, 0, 1)
      const point = lightAt(a, j === 1 ? 1 : -1)
      unit.position.set(point.x, point.y, point.z)
      unit.rotation.y = atriumYaw + Math.PI + a
      unit.scale.setScalar(point.scale)
    }
  }
  function expose(p, camera) {
    if (p.phase !== 'review' || p.pictures.length > p.index) return
    const photo = document.createElement('canvas')
    photo.width = printWidth
    photo.height = printHeight
    p.pictures.push(photo)
    // A real copy of the drawn frame remains usable while the browser
    // finishes the asynchronous, higher-resolution readback.
    const src = renderer.domElement
    const worldHeight = 2 * cameraRadius * Math.tan((camera.fov * Math.PI) / 360)
    const w = (frameWidth / worldHeight) * src.height,
      h = (w * printHeight) / printWidth
    photo
      .getContext('2d')
      .drawImage(src, (src.width - w) / 2, (src.height - h) / 2, w, h, 0, 0, printWidth, printHeight)
    photo.dataset.kind = 'frame'
    snapshot(renderer, scene, camera, photo).catch(() => {})
  }
  return { frame, expose }
}
