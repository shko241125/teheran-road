// Development only. Run with npm run qa -- --asset against the local game.
// Capture the actual generated meshes, never an approximation from a still.
import * as T from 'three'
import { GLTFExporter } from 'three/examples/jsm/exporters/GLTFExporter.js'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'
import { radioCue, transmissions } from '../src/walkie.js'
import { callGesture } from '../src/ear-contact.js'
import { eased } from '../src/cloth-parts.js'
import { gait } from '../src/stride.js'
import { aperture } from '../src/eye-motion.js'

const renderer = new T.WebGLRenderer({ alpha: true, antialias: true, preserveDrawingBuffer: true })
const clamp = (v) => Math.min(1, Math.max(0, v))
function bakeFace(geo, source, eye) {
  const a = geo.attributes
  const target = a.uv.clone()
  const opt = { side: T.DoubleSide, depthWrite: false, depthTest: false }
  let material
  if (eye) {
    // Rasterize the original cornea shader in UV space, one atlas tile per eye.
    const count = target.count / 2
    for (let i = 0; i < target.count; i++) target.setX(i, (Math.floor(i / count) + a.uv.getX(i)) * 0.5)
    const uniforms = T.UniformsUtils.clone(source.uniforms)
    uniforms.gaze.value.set(0, 0)
    uniforms.beacon.value.set(0, 0, 0)
    uniforms.irisMotion.value.set(...aperture(0, 0), 0.024)
    uniforms.evening.value = 0
    material = new T.ShaderMaterial({
      ...opt,
      uniforms,
      fragmentShader: source.fragmentShader,
      vertexShader:
        'attribute vec2 atlas;varying vec2 locationPx,edges,viewFacing;attribute vec2 region;void main(){viewFacing=vec2(0.);locationPx=region;edges=uv;gl_Position=vec4(atlas*2.-1.,0.,1.);}',
    })
  } else {
    // Flatten each ring from the nape to the nape. The face albedo is a
    // planar projection in game, with procedural temples and posterior skin.
    const last = a.land.count - 1
    let columns = 1
    while (columns < last && a.land.getY(columns) === a.land.getY(0)) columns++
    if ((last + 1) % columns || columns > last) throw Error('Unexpected facial grid')
    for (let i = 0; i <= last; i++) {
      target.setXY(
        i,
        (i % columns) / (columns - 1),
        (a.land.getY(0) - a.land.getY(i)) / (a.land.getY(0) - a.land.getY(last))
      )
    }
    material = new T.MeshBasicMaterial({ ...opt, map: source.map })
    material.onBeforeCompile = (s) => {
      // Under Basic the lit scatter pass has no normal or view vector.
      s.fragmentShader = s.fragmentShader.replace('#include <opaque_fragment>', '/*OUTPUT*/')
      source.onBeforeCompile(s)
      s.fragmentShader = s.fragmentShader.replace('/*OUTPUT*/', '#include <opaque_fragment>')
      s.vertexShader =
        'attribute vec2 atlas;\n' +
        s.vertexShader.replace('#include <project_vertex>', 'gl_Position=vec4(atlas*2.-1.,0.,1.);')
    }
  }
  geo.setAttribute('atlas', target)
  const m = new T.Mesh(geo, material)
  m.frustumCulled = false
  renderer.setSize(eye ? 1024 : 2048, eye ? 192 : 1536)
  renderer.setClearColor(0x000000, 0)
  renderer.render(m, new T.Camera())
  const c = document.createElement('canvas')
  c.width = renderer.domElement.width
  c.height = renderer.domElement.height
  c.getContext('2d').drawImage(renderer.domElement, 0, 0)
  const pix = c.getContext('2d').getImageData(0, 0, c.width, c.height).data
  let valid = 0
  for (let i = 0; i < pix.length; i += 64) if (pix[i] > 20 && pix[i + 3] > 100) valid++
  if (valid < (c.width * c.height) / 90) throw Error('Empty UV pass')
  const texture = new T.CanvasTexture(c)
  texture.colorSpace = T.SRGBColorSpace
  texture.userData.mimeType = eye ? 'image/png' : 'image/jpeg'
  texture.name = eye ? 'Iris • fixed gaze' : 'Haesol • field'
  geo.setAttribute('uv', target)
  geo.deleteAttribute('atlas')
  material.dispose()
  return texture
}
const images = new Map()
function panels(geo, map) {
  const { panel, uv } = geo.attributes
  const colour = new T.Float32BufferAttribute(new Float32Array(panel.count * 3), 3)
  let sample = images.get(map)
  if (!sample) {
    const c = document.createElement('canvas'),
      ctx = c.getContext('2d')
    const { width: w, height: h } = map.image
    c.width = w
    c.height = h
    ctx.drawImage(map.image, 0, 0)
    const data = ctx.getImageData(0, 0, w, h).data
    sample = (u, v) => {
      const i = 4 * (Math.round(clamp(1 - v) * (h - 1)) * w + Math.round(clamp(u) * (w - 1)))
      return new T.Color().setRGB(data[i] / 255, data[i + 1] / 255, data[i + 2] / 255, T.SRGBColorSpace)
    }
    images.set(map, sample)
  }
  for (let i = 0; i < panel.count; i++) {
    const c = new T.Color()
      .fromBufferAttribute(panel, i)
      .lerp(sample(uv.getX(i), uv.getY(i)), panel.getW(i))
    colour.setXYZ(i, c.r, c.g, c.b)
  }
  geo.setAttribute('color', colour)
}

function bindings(unit) {
  const lookup = new Map([[unit.root, unit.sides ? 'Haesol' : unit.root.name || 'Seolho']])
  if (unit.sides) {
    for (const key of ['hips', 'body', 'head']) lookup.set(unit[key], key)
    for (const link of unit.sides) {
      for (const part of ['thigh', 'shin', 'foot', 'shoulder', 'elbow', 'hand'])
        lookup.set(link[part], part + (link.s < 0 ? '_L' : '_R'))
    }
  }
  return lookup
}
function capture(unit) {
  const nodes = new Map(),
    materials = new Map(),
    geometries = new Map(),
    names = bindings(unit)
  const clone = (src) => {
    if (!src.visible || src.isSprite || src.isLight || src.isLine || src.isPoints) return
    if (src.geometry?.type === 'PlaneGeometry' && src.material.transparent && !src.material.depthWrite)
      return
    if (src.name === 'driver street' || src.name === 'driver arms') return
    let item
    if (!src.isMesh) item = src.isBone ? new T.Bone() : new T.Group()
    else {
      const key = src.geometry.uuid + (src.material.map ? 1 : 0)
      let g = geometries.get(key),
        m = materials.get(src.material)
      const a = src.geometry.attributes
      const eye = !!a.region,
        face = !!a.land && !!src.material.map,
        cloth = !!a.panel
      if (!g) {
        g = src.geometry.clone()
        geometries.set(key, g)
        if (cloth) panels(g, src.material.map)
        if (!g.attributes.normal) g.computeVertexNormals()
      }
      if (!m) {
        const s = src.material
        const map = face || eye ? bakeFace(g, s, eye) : cloth ? null : s.map?.image ? s.map : null
        const options = {
          map,
          color: s.color ?? 0xffffff,
          vertexColors: cloth || !!s.vertexColors,
          side: T.DoubleSide,
          transparent: eye || (!!s.transparent && !a.brush),
          opacity: s.opacity ?? 1,
          alphaTest: s.alphaTest || 0,
        }
        m =
          eye || s.isMeshBasicMaterial
            ? new T.MeshBasicMaterial(options)
            : s.isMeshPhysicalMaterial
              ? new T.MeshPhysicalMaterial({
                  ...options,
                  metalness: s.metalness,
                  roughness: s.roughness,
                  clearcoat: s.clearcoat,
                  clearcoatRoughness: s.clearcoatRoughness,
                })
              : new T.MeshStandardMaterial({
                  ...options,
                  roughness: face
                    ? 0.56
                    : Math.max(0.19, Math.min(0.91, 3.15 / Math.sqrt(s.shininess || 13))),
                  metalness: face ? 0 : s.shininess > 50 ? 0.33 : 0.035,
                  emissive: s.emissive ?? 0,
                })
        materials.set(src.material, m)
      }
      for (const field of Object.keys(g.attributes)) {
        if (!['position', 'normal', 'uv', 'color', 'skinIndex', 'skinWeight'].includes(field))
          g.deleteAttribute(field)
      }
      if (!m.map) g.deleteAttribute('uv')
      item = src.isSkinnedMesh ? new T.SkinnedMesh(g, m) : new T.Mesh(g, m)
      if (src.name === 'Haesol • throat') {
        item.morphTargetDictionary = { ...src.morphTargetDictionary }
        item.morphTargetInfluences.fill(0)
      }
      if (g.morphAttributes.position?.length === 5) {
        item.morphTargetDictionary = { Focus: 0, Relief: 1, Breath: 2, Round: 3, Spread: 4 }
        item.morphTargetInfluences.fill(0)
      }
    }
    if (src !== unit.root) {
      item.position.copy(src.position)
      item.scale.copy(src.scale)
      item.quaternion.copy(src.quaternion).normalize()
    }
    item.name =
      names.get(src) ||
      (src.name || (src.isMesh ? 'Surface' : 'Hinge')).replace(/[^A-Za-z0-9_]+/g, '_') + '_' + nodes.size
    nodes.set(src, item)
    for (const child of src.children) {
      const part = clone(child)
      if (part) item.add(part)
    }
    return item
  }
  const root = clone(unit.root)
  for (const [src, item] of nodes) {
    if (!src.isSkinnedMesh) continue
    const { bones, boneInverses } = src.skeleton
    const linked = bones.map((o) => nodes.get(o))
    if (!linked.every((o) => o?.isBone)) throw Error('Invalid skin')
    root.add(item)
    item.bind(
      new T.Skeleton(
        linked,
        boneInverses.map((m) => m.clone())
      ),
      src.bindMatrix
    )
  }
  return { root, nodes }
}
// Sample the procedural rig after velocity smoothing settles. Keep only
// moving channels, in local space, with the first pose repeated at the seam.
function cycleClip(nodes, time, name, step, samples = 48, dialogue = false) {
  const times = Array.from({ length: samples + 1 }, (_, i) => (i * time) / samples)
  const take = []
  for (const [src, node] of nodes) {
    if (!node.parent) continue
    for (const k of ['position', 'quaternion', 'scale']) take.push({ src, node, k, data: [] })
    if (src.name === 'Haesol • throat' || (dialogue && node.morphTargetInfluences?.length === 5))
      take.push({ src, node, k: 'morphTargetInfluences', data: [] })
  }
  for (let i = 0; i < samples; i++) {
    step(time / samples, times[i])
    for (const t of take) {
      const value = t.src[t.k]
      if (t.k === 'morphTargetInfluences') t.data.push(...value)
      else value.toArray(t.data, t.data.length)
    }
  }
  const tracks = []
  for (const { data, k, node } of take) {
    const q = k === 'quaternion',
      weights = k === 'morphTargetInfluences',
      n = q ? 4 : weights ? node.morphTargetInfluences.length : 3
    if (!data.some((x, i) => Math.abs(x - data[i % n]) > 1e-6)) continue
    // Ease the last quiet beat into the loop before closing the final frame.
    if (dialogue) {
      for (let i = samples - 13; i < samples; i++) {
        const w = eased((i - samples + 13) / 13)
        if (q)
          new T.Quaternion()
            .fromArray(data, i * n)
            .slerp(new T.Quaternion().fromArray(data), w)
            .toArray(data, i * n)
        else for (let j = 0; j < n; j++) data[i * n + j] += w * (data[j] - data[i * n + j])
      }
    }
    data.push(...data.slice(0, n))
    if (!data.every(Number.isFinite)) throw Error('Nonfinite animation ' + node.name)
    if (q)
      for (let i = n; i < data.length; i += n) {
        let dot = 0
        for (let j = 0; j < n; j++) dot += data[i + j] * data[i + j - n]
        if (dot < 0) for (let j = 0; j < n; j++) data[i + j] *= -1
      }
    const Track = q ? T.QuaternionKeyframeTrack : weights ? T.NumberKeyframeTrack : T.VectorKeyframeTrack
    tracks.push(new Track(node.uuid + '.' + k, times, data))
  }
  return new T.AnimationClip(name, time, tracks)
}
function animation(unit, nodes) {
  if (!unit.sides) {
    let stage = 0
    return [
      cycleClip(
        nodes,
        4,
        'Running gear',
        (dt) => {
          const a = (stage / 4) * Math.PI * 2
          const turn = Math.sin(a)
          for (const o of nodes.keys()) {
            if (o.name === 'knuckle' && o.position.z < 0)
              o.rotation.y = -turn * 0.404 * (1 + 0.103 * Math.sign(o.position.x) * turn)
            if (o.name === 'rolling') o.rotation.x = (-1.5 * Math.sin(a)) / o.parent.position.y
            if (o.name === 'steering') o.rotation.z = -1.204 * turn
            if (o.name === 'wiper') o.rotation.z = 0.051 + 0.68 * (1 - Math.cos(2 * a))
            if (o.name === 'active spoiler') {
              const fraction = 0.5 - 0.5 * Math.cos(a)
              o.position.y = o.userData.rest + 0.11 * fraction
              o.rotation.x = -0.122 * fraction
            }
            if (o.name === 'deck brake') {
              const fraction = 0.5 - 0.5 * Math.cos(a)
              o.position.y = 0.095 * fraction
              o.children[0].rotation.x = -0.148 * fraction
            }
          }
          stage += dt
        },
        96
      ),
    ]
  }
  const tracks = [
    [2.35, 'Walk'],
    [6.35, 'Sprint'],
  ].map(([v, name]) => {
    for (let i = 0; i < 180; i++) unit.update(1 / 60, v, 0, false)
    const length = gait(v).stride
    return cycleClip(nodes, length / v, name, (dt) => unit.update(dt, v, 0, false))
  })
  for (let i = 0; i < 240; i++) unit.update(1 / 60, 0, 0, false)
  const msg = transmissions[2]
  tracks.push(
    cycleClip(
      nodes,
      7,
      'Radio',
      (dt, at) => {
        const { active } = callGesture(at)
        const t = Math.max(0, Math.min(msg.time - 0.001, at - 1.32))
        const voice = radioCue(msg.start + t)
        unit.update(dt, 0, 0, false, voice.expression * active, voice.gaze * active, 0, 0, { voice })
        unit.listen(false, active)
        unit.sides[0].elbow.rotation.x = 0.255 + 0.172 * active
      },
      280,
      true
    )
  )
  return tracks
}
function inspect(root) {
  let meshes = 0,
    triangles = 0,
    vertices = 0,
    morphs = 0,
    skins = 0
  root.updateMatrixWorld(true)
  root.traverse((node) => {
    if (!node.isMesh) return
    const g = node.geometry
    const size = g.attributes.position.count
    if (
      !g.attributes.position.array.every(Number.isFinite) ||
      !node.matrixWorld.elements.every(Number.isFinite)
    )
      throw Error('Malformed mesh ' + node.name)
    meshes++
    if (node.isSkinnedMesh) skins++
    triangles += (g.index?.count ?? size) / 3
    vertices += size
    morphs += g.morphAttributes.position?.length || 0
  })
  const bounds = new T.Box3().setFromObject(root, true)
  return {
    meshes,
    vertices,
    triangles,
    morphs,
    skins,
    mm: bounds.getSize(new T.Vector3()).multiplyScalar(1000).toArray().map(Math.round),
  }
}
let files, scene, group
window.packageMesh = async (vehicle) => {
  const unit = vehicle ? { root: nightline.garage.display } : nightline.garage.inspecting
  if (!vehicle) {
    for (let i = 0; i < 90; i++) unit.update(1 / 60, 0, 0, false)
    const eye = unit.root.getObjectByName('Haesol • corneas')
    for (
      let i = 0;
      i < 40 && (!eye.visible || eye.material.uniforms.irisMotion.value.x > aperture(0, 0)[0] + 0.014);
      i++
    )
      unit.update(1 / 60, 0, 0, false)
  }
  const { root, nodes } = capture(unit)
  const original = inspect(root)
  const clips = animation(unit, nodes)
  const asset = new T.Scene()
  asset.add(root)
  // glTF requires meshes controlled by joints to live in root space.
  for (const node of nodes.values()) if (node.isSkinnedMesh) asset.add(node)
  const buffer = await new GLTFExporter().parseAsync(asset, { binary: true, animations: clips, trs: true })
  files = await new GLTFLoader().parseAsync(buffer, '')
  group = files.scene
  let glove
  group.traverse((m) => {
    if (m.isSkinnedMesh) m.frustumCulled = false
    if (m.name.startsWith('Right_glove_')) glove = m
  })
  const restored = inspect(group)
  const channels = files.animations.map((clip) => {
    const mixer = new T.AnimationMixer(group)
    mixer.clipAction(clip).play()
    const initial = new Map()
    let moving = 0
    const peaks = [0, 0, 0, 0, 0],
      throat = [0, 0, 0, 0]
    let touchMM = 0
    for (let i = 0; i < 48; i++) {
      mixer.setTime((i / 48) * clip.duration)
      group.updateMatrixWorld(true)
      if (clip.name === 'Radio' && i >= 11 && i <= 33) {
        const inv = group.getObjectByName('head').matrixWorld.clone().invert().multiply(glove.matrixWorld)
        const v = new T.Vector3(),
          target = new T.Vector3(0.098, -0.018, -0.002)
        let closest = Infinity
        const ids = glove.geometry.attributes.skinIndex
        for (let j = 0; j < ids.count; j++) {
          const k = Math.max(ids.getX(j), ids.getY(j))
          if (k === 2 || k === 3)
            closest = Math.min(closest, glove.getVertexPosition(j, v).applyMatrix4(inv).distanceTo(target))
        }
        touchMM = Math.max(touchMM, 1000 * closest)
      }
      group.traverse((o) => {
        if (o.morphTargetInfluences) {
          const out = o.morphTargetInfluences.length === 4 ? throat : peaks
          o.morphTargetInfluences.forEach((value, k) => (out[k] = Math.max(out[k], value)))
        }
        const e = o.matrixWorld.elements
        if (!e.every(Number.isFinite)) throw Error('Nonfinite transform ' + o.name)
        if (!i) initial.set(o, e.slice())
        if (i === 26 && e.some((v, j) => Math.abs(v - initial.get(o)[j]) > 0.001)) moving++
      })
    }
    mixer.stopAllAction()
    return {
      name: clip.name,
      duration: clip.duration,
      tracks: clip.tracks.length,
      moving,
      ...(vehicle ? null : { throat }),
      ...(clip.name === 'Radio' ? { peaks, touchMM } : null),
    }
  })
  scene = new T.Scene()
  scene.background = new T.Color(0x192332)
  scene.add(group, new T.HemisphereLight(0xd4e4ff, 0xffcabc, 1.54))
  function lamp(x, y, z, intensity, color) {
    const l = new T.DirectionalLight(color, intensity)
    l.position.set(x, y, z)
    scene.add(l)
  }
  lamp(3, 5, -4, 2.28, 0xfff0df)
  lamp(-4, 2, -3, 0.87, 0xd5e8ff)
  lamp(-3, 2, 4, 3.2, 0xaddaff)
  const url = URL.createObjectURL(new Blob([buffer], { type: 'model/gltf-binary' }))
  const a = document.createElement('a')
  a.href = url
  a.download =
    unit.root.name === 'Haetae' ? 'Haetae-GT.glb' : vehicle ? 'Seolho-S.glb' : 'Haesol-Ascent.glb'
  a.click()
  return { bytes: buffer.byteLength, original, restored, channels }
}
window.inspectMesh = (view) => {
  const camera = new T.PerspectiveCamera(28, 1, 0.004, 100)
  const [x, y, z, h, clip, phase, wheel] = view
  camera.position.set(x, y, z)
  camera.lookAt(0, h, 0)
  renderer.setSize(1120, 1120)
  let mixer
  if (clip !== undefined) {
    mixer = new T.AnimationMixer(group)
    mixer.clipAction(files.animations[clip]).play()
    mixer.setTime(files.animations[clip].duration * phase)
  }
  if (wheel) {
    const rim = group.getObjectsByProperty('isMesh', true).find((o) => o.name.startsWith('Wrap_'))
    const center = rim.getWorldPosition(new T.Vector3())
    camera.position.copy(center).add(new T.Vector3(0.039, 0.103, 0.466))
    camera.fov = 53
    camera.updateProjectionMatrix()
    camera.lookAt(center)
  }
  renderer.render(scene, camera)
  mixer?.stopAllAction()
  return renderer.domElement.toDataURL('image/jpeg', 0.95)
}
