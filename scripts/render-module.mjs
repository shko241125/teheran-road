import { build } from 'esbuild'
import { dirname, relative, resolve, sep } from 'node:path'
import { createHash } from 'node:crypto'

// A stable, small interface in front of Three. Esbuild checks both sides at
// build time. Keep import-is-undefined fatal when updating this list.
const graphics = `AdditiveBlending, BackSide, Bone, BoxGeometry, BufferAttribute, BufferGeometry, CanvasTexture, CatmullRomCurve3, CircleGeometry, Color, ConeGeometry, CylinderGeometry, DataTexture, DirectionalLight, DoubleSide, DynamicDrawUsage, Euler, Float32BufferAttribute, Fog, FogExp2, Group, HemisphereLight, IcosahedronGeometry, InstancedBufferAttribute, InstancedMesh, InterleavedBuffer, InterleavedBufferAttribute, LatheGeometry, LineSegments, LinearFilter, LinearMipmapLinearFilter, Matrix3, Matrix4, Mesh, MeshBasicMaterial, MeshLambertMaterial, MeshPhongMaterial, MeshPhysicalMaterial, MeshStandardMaterial, NoColorSpace, Object3D, OctahedronGeometry, Path, PerspectiveCamera, PlaneGeometry, Points, Quaternion, RepeatWrapping, RingGeometry, SRGBColorSpace, Scene, ShaderMaterial, Shape, ShapeGeometry, ShapeUtils, Skeleton, SkinnedMesh, SphereGeometry, Sprite, SpriteMaterial, Texture, TorusGeometry, TriangleFanDrawMode, TriangleStripDrawMode, TrianglesDrawMode, TubeGeometry, Uint16BufferAttribute, Vector2, Vector3, Vector4, WebGLRenderTarget, WebGLRenderer`
export async function renderModule() {
  const result = await build({
    stdin: { contents: 'export {' + graphics + "} from 'three'", resolveDir: resolve('.') },
    format: 'esm',
    minify: true,
    bundle: true,
    write: false,
    target: 'es2020',
  })
  const data = result.outputFiles[0].contents
  const label = createHash('sha256').update(data).digest('hex').slice(0, 12)
  const path = 'stages/engine-' + label + '.js'
  const reference = 'teheran-engine/' + label
  const plugin = {
    name: 'one-renderer',
    setup(builder) {
      builder.onResolve({ filter: /^three$/ }, () => ({ path: 'three', namespace: 'interface' }))
      builder.onLoad({ filter: /.*/, namespace: 'interface' }, () => ({
        contents: 'export {' + graphics + "} from '" + reference + "'",
        loader: 'js',
      }))
      builder.onResolve({ filter: /^teheran-engine\// }, ({ path }) => ({ path, external: true }))
    },
  }
  // Resolve relative to each importing module, including split chunks. The
  // reference also carries the engine version into esbuild's chunk hashes.
  function link(file) {
    const url = relative(dirname(file.path), resolve('dist', path)).split(sep).join('/')
    return file.text.replaceAll(JSON.stringify(reference), JSON.stringify('./' + url))
  }
  return { path, data, plugin, link }
}
