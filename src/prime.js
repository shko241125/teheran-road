import * as T from 'three'

// Submit shaders for one representative of each material + geometry
// layout before constructing the player car. The driver can compile
// them while the CPU is still preparing meshes. Reuse the original
// scene lighting without reparenting one object or disabling diagnostics.
export function prime(renderer, scene, camera, lit, root = scene) {
  const samples = new T.Group(),
    found = new Set()
  root.traverse((node) => {
    if (!(node.isMesh || node.isSprite || node.isPoints)) return
    const mat = node.material
    if (!mat || Array.isArray(mat)) return
    const g = node.geometry
    const layout =
      mat.id * 128 +
      Number(!!node.isInstancedMesh) * 32 +
      Number(!!node.instanceColor) * 16 +
      Number(!!g.attributes.color) * 8 +
      Number(!!g.attributes.tangent) * 4 +
      Number(!!g.attributes.uv) * 2 +
      Number(!!node.isSprite)
    if (found.has(layout)) return
    samples.children.push(node)
    found.add(layout)
  })
  performance.mark(root === scene ? 'prime-begin' : 'paint-begin')
  if (lit) {
    const target = new T.WebGLRenderTarget(1, 1)
    const saved = renderer.getRenderTarget()
    try {
      renderer.setRenderTarget(target)
      renderer.compile(samples, camera, scene)
    } finally {
      renderer.setRenderTarget(saved)
      target.dispose()
    }
  }
  renderer.compile(samples, camera, scene)
  samples.children.length = 0
  performance.mark(root === scene ? 'prime-sent' : 'paint-sent')
}
