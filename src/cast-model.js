import { AnimationMixer } from 'three'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'

export const parseCharacter = (buffer) => new GLTFLoader().parseAsync(buffer, '')

async function bytes(id, signal) {
  const packed = document.getElementById('glb-' + id)
  if (packed) {
    const encoded = packed.textContent
    let data
    if (Uint8Array.fromBase64) data = Uint8Array.fromBase64(encoded)
    else {
      const text = atob(encoded)
      data = new Uint8Array(text.length)
      for (let i = 0; i < text.length; i++) data[i] = text.charCodeAt(i)
    }
    const stream = new Blob([data]).stream().pipeThrough(new DecompressionStream('gzip'))
    return new Response(stream).arrayBuffer()
  }
  const response = await fetch('characters/' + id + '.glb', { signal })
  if (!response.ok) throw Error('Character HTTP ' + response.status)
  return response.arrayBuffer()
}

// The supplied files use metres and face +Z, including a corrective root
// rotation. Keep that node, its skin, PBR textures and morph names intact.
export async function loadActor(id, signal) {
  const buffer = await bytes(id, signal)
  signal.throwIfAborted()
  const { scene: root, animations } = await parseCharacter(buffer)
  root.name = 'cast-' + id
  const mixer = new AnimationMixer(root)
  const clips = new Map(animations.map((clip) => [clip.name, clip]))
  const faces = []
  const resources = new Set()
  root.traverse((node) => {
    if (!node.isMesh) return
    node.frustumCulled = false
    if (node.morphTargetDictionary?.blink !== undefined) faces.push(node)
    resources.add(node.geometry)
    if (node.skeleton) resources.add(node.skeleton)
    resources.add(node.material)
    for (const value of Object.values(node.material)) if (value?.isTexture) resources.add(value)
  })
  let action,
    seconds = 0
  function pose(name, dt, speed = 1, cut = false) {
    const next = mixer.clipAction(clips.get(name))
    if (next !== action || cut) {
      if (cut) mixer.stopAllAction()
      else action?.fadeOut(0.2)
      next.reset().play()
      if (action && !cut) next.fadeIn(0.2)
      action = next
    }
    action.timeScale = speed
    seconds += dt
    mixer.update(dt)
    const blink = Math.max(0, 1 - Math.abs((seconds % 3.71) - 2.54) / 0.095)
    for (const face of faces) {
      const { morphTargetDictionary: d, morphTargetInfluences: w } = face
      w[d.blink] = blink
      w[d.open] = name === 'talk' ? 0.23 * Math.max(0, Math.sin(seconds * 17)) : 0
    }
  }
  function dispose() {
    root.removeFromParent()
    mixer.stopAllAction()
    mixer.uncacheRoot(root)
    const images = new Set()
    for (const obj of resources) {
      if (obj.isTexture) images.add(obj.image)
      obj.dispose()
    }
    for (const img of images) img?.close?.()
  }
  return { id, root, pose, dispose }
}
