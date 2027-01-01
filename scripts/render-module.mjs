import { fileURLToPath } from 'node:url'
import { build } from 'esbuild'
import { basename, dirname, relative, resolve, sep } from 'node:path'
import { createHash } from 'node:crypto'

// A stable, small interface in front of Three. Esbuild checks both sides at
// build time. Keep import-is-undefined fatal when updating this list.
const graphics = `AdditiveBlending, BackSide, FrontSide, Bone, Box3, BoxGeometry, BufferAttribute, BufferGeometry, CanvasTexture, CatmullRomCurve3, CircleGeometry, Color, ConeGeometry, CylinderGeometry, DataTexture, DirectionalLight, DoubleSide, DynamicDrawUsage, Euler, Float32BufferAttribute, Fog, FogExp2, Group, HemisphereLight, IcosahedronGeometry, InstancedBufferAttribute, InstancedMesh, InterleavedBuffer, InterleavedBufferAttribute, LatheGeometry, LineSegments, LinearFilter, LinearMipmapLinearFilter, Matrix3, Matrix4, Mesh, MeshBasicMaterial, MeshLambertMaterial, MeshPhongMaterial, MeshPhysicalMaterial, MeshStandardMaterial, NoColorSpace, Object3D, OctahedronGeometry, Path, PerspectiveCamera, PlaneGeometry, Points, Quaternion, RepeatWrapping, RingGeometry, SRGBColorSpace, Scene, ShaderMaterial, Shape, ShapeGeometry, ShapeUtils, Skeleton, SkinnedMesh, SphereGeometry, Sprite, SpriteMaterial, Texture, TorusGeometry, TriangleFanDrawMode, TriangleStripDrawMode, TrianglesDrawMode, TubeGeometry, Uint16BufferAttribute, Vector2, Vector3, Vector4, WebGLRenderTarget`
const id = (bytes) => createHash('sha256').update(bytes).digest('hex').slice(0, 12)
export async function renderModule() {
  // Build core and WebGL together. This keeps one copy of the math,
  // materials and geometry classes, even when the car runs first.
  const core = fileURLToPath(new URL('./three.core.js', import.meta.resolve('three')))
  const result = await build({
    entryPoints: { geometry: 'geometry', device: 'device', actors: 'src/cast-model.js' },
    format: 'esm',
    minify: true,
    bundle: true,
    splitting: true,
    write: false,
    outdir: 'dist',
    target: 'es2020',
    plugins: [
      {
        name: 'render-parts',
        setup(b) {
          // The GLB loader and animation player share math and materials with the road.
          b.onResolve({ filter: /^three$/ }, ({ importer }) =>
            importer === 'device' ? undefined : { path: core }
          )
          b.onResolve({ filter: /^(geometry|device)$/ }, ({ path }) => ({
            path,
            namespace: 'render-parts',
          }))
          b.onLoad({ filter: /.*/, namespace: 'render-parts' }, ({ path }) => ({
            contents:
              path === 'geometry'
                ? 'export {' + graphics + '} from ' + JSON.stringify(core)
                : "export {WebGLRenderer} from 'three'",
            resolveDir: resolve('.'),
          }))
        },
      },
    ],
  })
  // Only WebGLRenderer needs three.module.js. The geometry entry points
  // at the matching core file distributed with this exact Three version.
  const shared = result.outputFiles.find((f) => basename(f.path).startsWith('chunk-'))
  const part = (name) => result.outputFiles.find((f) => basename(f.path) === name + '.js').text
  if (!shared || result.outputFiles.length !== 4 || part('geometry').length > 4096)
    throw Error('Unexpected renderer partition')
  const data = shared.contents,
    hash = id(data),
    path = 'stages/engine-' + hash + '.js'
  const reference = 'teheran-engine/' + hash
  // Inline the small named re-export module in the app, leaving a direct
  // import to the same core as the renderer. Hash after linking.
  const original = JSON.stringify('./' + basename(shared.path))
  if (!part('geometry').includes(original) || !part('device').includes(original))
    throw Error('Expected one shared geometry implementation')
  const exports = part('geometry').replaceAll(original, JSON.stringify(reference))
  const driver = part('device').replaceAll(original, JSON.stringify('./' + basename(path)))
  const player = part('actors').replaceAll(original, JSON.stringify('./' + basename(path)))
  const actors = 'stages/actors-' + id(player) + '.js'
  const name = 'stages/device-' + id(driver) + '.js',
    device = 'teheran-device/' + id(driver)
  const plugin = {
    name: 'one-renderer',
    setup(builder) {
      builder.onResolve({ filter: /^\.\/cast-model\.js$/ }, () => ({
        path: 'teheran-actors/' + id(player),
        external: true,
      }))
      builder.onResolve({ filter: /^three$/ }, ({ importer }) => ({
        path: importer === resolve('src/display.js') ? 'main' : 'geometry',
        namespace: 'interface',
      }))
      builder.onLoad({ filter: /.*/, namespace: 'interface' }, ({ path }) => ({
        contents:
          path === 'main'
            ? 'export * from "three";export {WebGLRenderer} from ' + JSON.stringify(device)
            : exports,
        loader: 'js',
      }))
      builder.onResolve({ filter: /^teheran-(engine|device)\// }, ({ path }) => ({ path, external: true }))
    },
  }
  function link(file) {
    const local = (k) => './' + relative(dirname(file.path), resolve('dist', k)).split(sep).join('/')
    return file.text
      .replaceAll(JSON.stringify(reference), JSON.stringify(local(path)))
      .replaceAll(JSON.stringify(device), JSON.stringify(local(name)))
      .replaceAll(JSON.stringify('teheran-actors/' + id(player)), JSON.stringify(local(actors)))
  }
  return { path, data, plugin, link, device: name, driver, actors, player }
}
