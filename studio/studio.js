import * as T from 'three'
import { measurements, engineeringView } from './measure.js'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'
const $ = (id) => document.getElementById(id),
  canvas = $('window'),
  motion = matchMedia('(prefers-reduced-motion: reduce)')
const manifests = STUDIO_MANIFEST
const paints = [0xc9d7de, 0x03766d, 0xb71923, 0x131d38, 0xfab82d]
// target XYZ, camera offset XYZ, minimum composed width (portrait)
const views = [
  {
    title: '윤해솔',
    tag: 'FIELD ENGINEER  /  219',
    story: '끊어진 중계망을 복구하는 야간 기사. 등강복에 무전기와 구조 로프를 달았습니다.',
    cameras: {
      전신: [0, 0.868, 0, 1.43, 0.42, -3.91, 1.24],
      얼굴: [0, 1.532, 0, 0.224, 0.045, -0.786, 0.34],
      무전기: [0, 1.282, 0, -0.59, 0.184, -1.36, 0.65],
      등판: [0, 1.15, 0, -0.38, 0.087, 1.96, 0.89],
      장비: [0, 0.889, 0, 0.932, 0.136, -0.824, 0.69],
    },
    details: ['평상시', '집중', '안도', '호흡', '둥글게', '넓게'],
    actions: ['대기', '걷기', '질주', '무전'],
  },
  {
    title: '설호 S',
    tag: 'REAR ENGINE  /  S',
    story:
      '낮은 앞덮개와 넓은 뒤 펜더가 이어지는 2도어 쿠페. 주행 동작을 천천히 돌려 날개와 휠을 확인하세요.',
    cameras: {
      전면: [0, 0.61, 0, 5.96, 2.6, -7.2, 5.43],
      측면: [0, 0.62, 0, 8.1, 0.62, 0, 5.25],
      휠: [0.782, 0.356, -1.233, 1.872, 0.26, -0.7, 1.02],
      등화: [0.512, 0.613, -1.862, 1.12, 0.46, -1.54, 1.33],
      후면: [0, 0.664, 0.1, -5.46, 2.486, 7.86, 5.52],
      핸들: [0, 0, 0, 0, 0.095, 0.462, 0.46],
    },
    details: ['빙하', '옥빛', '단풍', '자정', '유자'],
    actions: ['정차', '주행 장치'],
  },
  {
    title: '해태 GT',
    tag: 'GRAND TOURER  /  GT',
    story:
      '테헤란로를 달리는 장거리 쿠페. 앞바퀴 위에서 솟은 곡면과 뒷유리를 따라 내려오는 지붕선을 살펴보세요.',
    cameras: {
      전면: [0, 0.642, 0, 6.23, 2.36, -7.907, 5.74],
      측면: [0, 0.655, 0, 8.83, 0.62, 0, 5.57],
      휠: [0.868, 0.365, -1.485, 1.868, 0.26, -0.58, 1.02],
      등화: [0.637, 0.657, -2.066, 1.13, 0.77, -1.58, 1.433],
      후면: [0, 0.629, 0.17, -5.716, 2.03, 8.36, 5.75],
      핸들: [0, 0, 0, 0, 0.095, 0.462, 0.46],
    },
    colors: [0xff620c, 0x232451, 0xf1eee5, 0xeb2e71, 0xb2e230],
    details: ['일몰', '남색', '자작', '진달래', '라임'],
    actions: ['정차', '주행 장치'],
  },
]
const ids = ['pilot', 'coupe', 'haetae']
let metricCamera
const helpLine = $('help').textContent
let renderer,
  controls,
  scene,
  camera,
  stage,
  transport,
  active = -1,
  current,
  mode = 0,
  at = 0,
  view = 0,
  look = 0,
  speed = 1
let playing = false,
  spinning = false,
  sequence = 0,
  request,
  raf = 0,
  last = 0,
  opened = false,
  tween
const loader = new GLTFLoader(),
  pool = new Map()
function lamp(x, y, z, intensity, color) {
  const l = new T.DirectionalLight(color, intensity)
  l.position.set(x, y, z)
  scene.add(l)
  return l
}
function environment() {
  const room = new T.Scene()
  room.background = new T.Color(0.18, 0.215, 0.275)
  const quad = new T.PlaneGeometry(1, 1)
  for (const [x, y, z, w, h, p] of [
    [3, 6, -4, 7, 2, 4.5],
    [-3, 5, 5, 8, 1.4, 5.6],
    [1, 6, 0, 5.6, 4, 0.96],
    [-6, 2, -1, 6, 1.1, 5],
    [6, 2, 0.5, 5, 0.34, 4.4],
  ]) {
    const m = new T.Mesh(quad, new T.MeshBasicMaterial({ color: new T.Color(0.9 * p, 0.965 * p, p) }))
    m.position.set(x, y, z)
    m.lookAt(0, 0.7, 0)
    m.scale.set(w, h, 1)
    room.add(m)
  }
  const builder = new T.PMREMGenerator(renderer),
    env = builder.fromScene(room, 0.024, 0.1, 30, { size: 128 })
  scene.environment = env.texture
  scene.environmentIntensity = 0.72
  room.children.forEach((m) => m.material.dispose())
  builder.dispose()
  quad.dispose()
}
function init() {
  renderer = new T.WebGLRenderer({
    canvas,
    alpha: true,
    antialias: true,
    powerPreference: 'high-performance',
  })
  renderer.outputColorSpace = T.SRGBColorSpace
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = T.PCFSoftShadowMap
  renderer.setClearAlpha(0)
  scene = new T.Scene()
  camera = new T.PerspectiveCamera(28, 1, 0.005, 90)
  camera.position.set(0, 0.93, -4)
  controls = new OrbitControls(camera, canvas)
  controls.enableDamping = !motion.matches
  controls.dampingFactor = 0.13
  controls.enablePan = false
  controls.maxPolarAngle = Math.PI * 0.545
  controls.minPolarAngle = 0.22
  controls.autoRotateSpeed = 0.76
  controls.rotateSpeed = 0.72
  controls.zoomSpeed = 0.89
  controls.addEventListener('start', () => {
    tween = null
    spin(false)
  })
  controls.addEventListener('change', invalidate)
  scene.add(new T.HemisphereLight(0xd4e4ff, 0xffcabc, 1.32))
  const key = lamp(3, 5, -4, 2.13, 0xfff0df)
  key.castShadow = true
  key.shadow.mapSize.set(1024, 1024)
  Object.assign(key.shadow.camera, { left: -3.7, right: 3.7, top: 3.7, bottom: -3.7, near: 0.1, far: 19 })
  key.shadow.camera.updateProjectionMatrix()
  key.shadow.bias = -0.00032
  lamp(-4, 2, -3, 0.9, 0xcadfff)
  lamp(-3, 2, 4, 2.9, 0xaadaff)
  environment()
  stage = new T.Group()
  const ground = new T.Mesh(
    new T.PlaneGeometry(21, 21),
    new T.ShadowMaterial({ color: 0x020913, opacity: 0.42 })
  )
  ground.rotation.x = -Math.PI / 2
  ground.position.y = -0.006
  ground.receiveShadow = true
  scene.add(ground)
  const drops = new T.Mesh(
    new T.PlaneGeometry(2, 2),
    new T.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      vertexShader:
        'varying vec2 v;void main(){v=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader:
        'varying vec2 v;void main(){float d=dot(v,v);gl_FragColor=vec4(.008,.02,.045,.72*exp(-3.6*d)*(1.-smoothstep(.62,1.,d)));}',
    })
  )
  drops.rotation.x = -Math.PI / 2
  drops.name = 'contact'
  stage.add(drops)
  const coords = []
  for (let i = 0; i < 144; i++) {
    const a = (i * Math.PI) / 72,
      b = ((i + 0.9) * Math.PI) / 72,
      dx = Math.sin(a),
      dz = Math.cos(a),
      r = i % 18 === 0 ? 1.055 : i % 6 === 0 ? 1.032 : 1.014
    coords.push(dx, 0, dz, Math.sin(b), 0, Math.cos(b), dx, 0, dz, dx * r, 0, dz * r)
  }
  const geom = new T.BufferGeometry()
  geom.setAttribute('position', new T.Float32BufferAttribute(coords, 3))
  const marks = new T.LineSegments(
    geom,
    new T.LineBasicMaterial({ color: 0xc0e3ff, transparent: true, opacity: 0.23 })
  )
  marks.name = 'compass'
  stage.add(marks)
  scene.add(stage)
  new ResizeObserver(resize).observe($('set'))
  motion.addEventListener('change', () => {
    if (motion.matches) {
      spin(false)
      tween = null
    }
    controls.enableDamping = !motion.matches
  })
  canvas.addEventListener('webglcontextlost', (e) => {
    e.preventDefault()
    message('그래픽 연결을 복구하고 있습니다.')
  })
  canvas.addEventListener('webglcontextrestored', () => {
    if (current) $('loading').hidden = true
    invalidate()
  })
  resize()
}
function resize() {
  const w = Math.max(1, canvas.clientWidth),
    h = Math.max(1, canvas.clientHeight)
  if (
    Math.abs(camera.aspect - w / h) < 0.000001 &&
    Math.abs(canvas.height / h - renderer.getPixelRatio()) < 0.01
  )
    return
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2, Math.sqrt(2850000 / (w * h))))
  renderer.setSize(w, h, false)
  camera.aspect = w / h
  camera.updateProjectionMatrix()
  if (current) frame(view, true)
  invalidate()
}
function mark(node, i) {
  Array.from(node.children).forEach((b, j) => b.setAttribute('aria-pressed', String(i === j)))
}
function makeButtons(id, items, callback) {
  const holder = $(id)
  holder.replaceChildren(
    ...items.map((v, i) => {
      const b = document.createElement('button')
      b.textContent = v
      b.onclick = () => {
        callback(i)
        mark(holder, i)
      }
      return b
    })
  )
  mark(holder, 0)
}
function metric(enabled) {
  controls.enabled = !enabled
  stage.visible = !enabled
  $('scale').hidden = !enabled
  $('auto').disabled = enabled
  $('help').textContent = enabled
    ? active
      ? '차체 정지 상태 · 옆면 직교 투영'
      : '부츠 포함 · 좌우 관절의 평균 높이'
    : helpLine
  metricCamera = enabled ? engineeringView($('scale'), current.measures, renderer.getPixelRatio()) : null
}
function frame(i, instant = false) {
  const cabin = active > 0 && i === 5,
    previousCabin = camera.fov !== 28
  view = i
  mark($('camera'), i)
  spin(false)
  tween = null
  camera.fov = cabin ? Math.min(98, Math.max(53, (Math.atan(0.5 / camera.aspect) * 360) / Math.PI)) : 28
  camera.updateProjectionMatrix()
  if (i === Object.keys(views[active].cameras).length) {
    animate(0)
    current.measures ??= measurements(current.group, active > 0)
    metric(true)
    return invalidate()
  }
  metric(false)
  const v = Object.values(views[active].cameras)[i]
  const target = new T.Vector3(...v.slice(0, 3))
  if (cabin) {
    current.wheel.getWorldPosition(target)
    target.y += 0.01
  }
  const offset = new T.Vector3(...v.slice(3, 6))
  const fit = Math.max(offset.length(), v[6] / (camera.aspect * 2 * Math.tan((camera.fov * Math.PI) / 360)))
  offset.setLength(cabin ? Math.min(0.529, fit) : fit)
  const destination = new T.Spherical().setFromVector3(offset)
  controls.minDistance = cabin ? 0.15 : active ? 0.34 : 0.18
  controls.maxDistance = cabin ? 0.554 : Math.max(active ? 17 : 8, fit * 1.55)
  // Reset residual inertial movement at a camera cut.
  controls.enableDamping = false
  controls.update()
  controls.enableDamping = !motion.matches
  tween = null
  if (instant || motion.matches || cabin || previousCabin) {
    controls.target.copy(target)
    camera.position.copy(target).add(offset)
    controls.update()
  } else {
    const start = new T.Spherical().setFromVector3(camera.position.clone().sub(controls.target))
    destination.theta =
      start.theta +
      Math.atan2(Math.sin(destination.theta - start.theta), Math.cos(destination.theta - start.theta))
    tween = { start, from: controls.target.clone(), target, destination, stamp: performance.now() }
  }
  invalidate()
}
function appearance(i) {
  if (!active && mode === 3 && transport) animate(0)
  look = i
  mark($('looks'), i)
  if (active) current.paint?.color.setHex((views[active].colors ?? paints)[i])
  else
    for (const m of current.face) {
      m.morphTargetInfluences.fill(0)
      if (i) m.morphTargetInfluences[i - 1] = 1
    }
  invalidate()
}
function play(on) {
  playing = on && !!transport
  $('toggle').setAttribute('aria-label', playing ? '일시 정지' : '재생')
  $('icon').setAttribute('d', playing ? 'M4 3h4v14H4zM12 3h4v14h-4z' : 'M5 3l12 7-12 7Z')
  invalidate()
}
function animate(i) {
  if (i && metricCamera) frame(active ? 1 : 0, true)
  mode = i
  mark($('motion'), i)
  current.mixer.stopAllAction()
  if (!active) mark($('looks'), i === 3 ? -1 : look)
  transport = i ? current.mixer.clipAction(current.clips[i - 1]).play() : null
  at = 0
  $('phase').value = '0'
  $('phase').disabled = !i
  play(i !== 0)
}
function spin(value) {
  spinning = value
  controls.autoRotate = value
  $('auto').setAttribute('aria-pressed', String(value))
  invalidate()
}
function invalidate() {
  if (!raf && !document.hidden) raf = requestAnimationFrame(draw)
}
function draw(now) {
  raf = 0
  const sec = Math.min(0.07, (now - last) / 1000)
  last = now
  if (tween) {
    const { start, destination, from, target, stamp } = tween
    const u = T.MathUtils.clamp((now - stamp) / 476, 0, 1),
      s = u * u * (3 - 2 * u)
    controls.target.lerpVectors(from, target, s)
    camera.position
      .setFromSphericalCoords(
        T.MathUtils.lerp(start.radius, destination.radius, s),
        T.MathUtils.lerp(start.phi, destination.phi, s),
        T.MathUtils.lerp(start.theta, destination.theta, s)
      )
      .add(controls.target)
    if (u === 1) tween = null
  }
  controls.update(sec)
  if (current && transport) {
    const duration = transport.getClip().duration
    if (playing) at = (at + (sec * speed) / duration) % 1
    current.mixer.setTime(duration * Math.min(0.99999, at))
    $('phase').value = String(Math.round(1000 * at))
  }
  renderer.render(scene, metricCamera || camera)
  if (tween || playing || spinning) invalidate()
}
function message(text, fail = false) {
  $('loading').hidden = false
  $('status').textContent = text
  $('retry').hidden = !fail
  const bar = $('loading').querySelector('progress')
  bar.hidden = fail
  bar.removeAttribute('value')
}
async function acquire(id, signal) {
  if (pool.has(id)) return pool.get(id)
  const file = manifests[id],
    data = $('model' + id)
  let buffer
  if (data) {
    const base = data.textContent
    if (typeof Uint8Array.fromBase64 === 'function') buffer = Uint8Array.fromBase64(base).buffer
    else {
      const raw = atob(base),
        bytes = new Uint8Array(raw.length)
      for (let i = 0; i < raw.length; i++) bytes[i] = raw.charCodeAt(i)
      buffer = bytes.buffer
    }
  } else {
    const res = await fetch(file.file + '?v=' + file.version, { signal })
    if (!res.ok) throw Error('Model file unavailable')
    if (!res.body?.getReader) buffer = await res.arrayBuffer()
    else {
      const reader = res.body.getReader(),
        bytes = new Uint8Array(file.bytes)
      const bar = $('loading').querySelector('progress')
      let offset = 0,
        shown = -1
      try {
        for (;;) {
          const { done, value } = await reader.read()
          if (signal.aborted) return null
          if (done) break
          if (offset + value.length > file.bytes) throw Error('Oversized model stream')
          bytes.set(value, offset)
          offset += value.length
          const percent = Math.floor((offset / file.bytes) * 100)
          if (percent !== shown) {
            shown = percent
            bar.value = offset / file.bytes
            $('status').textContent = views[id].title + ' 모델 다운로드 · ' + percent + '%'
          }
        }
        if (offset !== file.bytes) throw Error('Incomplete model stream')
        buffer = bytes.buffer
      } finally {
        reader.releaseLock()
      }
    }
  }
  if (buffer.byteLength !== file.bytes) throw Error('Model size mismatch')
  if (signal.aborted) return null
  message(views[id].title + ' 표면과 관절을 준비하는 중')
  const { scene: group, animations: clips } = await loader.parseAsync(buffer, '')
  if (signal.aborted) {
    const resources = new Set()
    group.traverse((m) => {
      if (m.isMesh) {
        resources.add(m.geometry)
        resources.add(m.material)
        if (m.material.map) resources.add(m.material.map)
      }
    })
    for (const r of resources) {
      r.image?.close?.()
      r.dispose()
    }
    return null
  }
  const face = []
  let paint, glove, wheel
  group.traverse((m) => {
    if (!m.isMesh) return
    // Bounds from the resting pose exclude the raised glove in a face crop.
    if (m.isSkinnedMesh) m.frustumCulled = false
    m.castShadow = !m.material.transparent
    if (m.name.startsWith('Wrap_')) wheel = m
    if (m.name.startsWith('Right_glove_') && location.search.includes('qa')) {
      glove = m
      m.onBeforeRender = () => {
        m.userData.renders = (m.userData.renders || 0) + 1
      }
    }
    if (m.morphTargetDictionary?.Focus === 0) face.push(m)
    if (m.material.clearcoat > 0 && !m.material.transparent) paint = m.material
  })
  const asset = {
    group,
    glove,
    wheel,
    clips,
    mixer: new T.AnimationMixer(group),
    face,
    paint,
    url: URL.createObjectURL(new Blob([buffer], { type: 'model/gltf-binary' })),
  }
  pool.set(id, asset)
  return asset
}
async function choose(id) {
  const token = ++sequence
  request?.abort()
  request = new AbortController()
  const spec = views[id]
  mark(document.querySelector('nav'), id)
  spin(false)
  if (current) {
    play(false)
    current.mixer.stopAllAction()
    current.group.removeFromParent()
  }
  metric(false)
  current = null
  transport = null
  tween = null
  $('panel').inert = true
  $('get').hidden = true
  $('stats').textContent = ''
  $('tag').textContent = spec.tag
  $('name').textContent = spec.title
  $('story').textContent = spec.story
  $('num').textContent = String(1 + id).padStart(2, '0')
  $('playGame').href = id === 0 ? '../?studio=radio' : id === 2 ? '../?studio=haetae' : '../?studio=pair'
  $('detail').textContent = id ? '색상' : '표정'
  makeButtons('camera', [...Object.keys(spec.cameras), '치수'], (i) => frame(i))
  makeButtons('looks', spec.details, appearance)
  makeButtons('motion', spec.actions, animate)
  $('set').dataset.model = ''
  $('set').setAttribute('aria-busy', 'true')
  message(spec.title + ' 모델을 여는 중')
  try {
    if (!pool.has(id)) await new Promise((resolve) => requestAnimationFrame(() => resolve()))
    if (sequence !== token) return
    const model = await acquire(id, request.signal)
    if (sequence !== token || !model) return
    current = model
    active = id
    const { file, bytes, meshes, triangles } = manifests[id]
    const contact = stage.getObjectByName('contact')
    contact.scale.set(id ? 1.46 : 0.43, id ? 3.16 : 0.32, 1)
    stage.getObjectByName('compass').scale.setScalar(id ? 2.78 : 0.887)
    scene.add(current.group)
    $('stats').replaceChildren(
      '메시 ' + meshes + ' · 삼각형 ' + triangles.toLocaleString('ko-KR') + '개  ',
      document.createElement('br'),
      (bytes / 1000000).toFixed(2) + ' MB'
    )
    $('get').href = current.url
    $('get').download = file
    $('get').hidden = false
    appearance(0)
    animate(0)
    frame(0, true)
    renderer.render(scene, metricCamera || camera)
    $('loading').hidden = true
    $('set').dataset.model = ids[id]
    $('set').setAttribute('aria-busy', 'false')
    $('panel').inert = false
    if (location.search.includes('qa'))
      window.exhibit = () => ({
        gloveFrames: current?.glove?.userData.renders ?? 0,
        clip: mode,
        progress: at,
        playing,
        spinning,
        look,
        view,
        model: active,
        scenes: pool.size,
        geometry: renderer.info.memory.geometries,
        textures: renderer.info.memory.textures,
        paint: current?.paint?.color.getHex(),
        face: current?.face.map((f) => f.morphTargetInfluences.slice()),
        measured: metricCamera ? current.measures.labels : null,
        camera: camera.position.toArray(),
        wheel: current?.wheel ? current.wheel.getWorldPosition(new T.Vector3()).toArray() : null,
        wheelMotion: current?.wheel ? current.wheel.parent.parent.rotation.z : null,
      })
  } catch (e) {
    if (token !== sequence || e.name === 'AbortError') return
    console.error(e)
    message('모델을 읽을 수 없습니다. 다른 모델을 선택하거나 다시 열어 주세요.', true)
    $('retry').onclick = () => choose(id)
    $('set').setAttribute('aria-busy', 'false')
  }
}
function setup() {
  init()
  opened = true
  $('toggle').onclick = () => {
    if (!mode) animate(1)
    else play(!playing)
  }
  $('phase').oninput = () => {
    play(false)
    at = Number($('phase').value) / 1000
    invalidate()
  }
  $('tempo').onclick = () => {
    speed = speed === 1 ? 0.5 : speed === 0.5 ? 0.25 : 1
    $('tempo').textContent = speed + '×'
  }
  ids.forEach((name, i) => ($(name).onclick = () => choose(i)))
  $('auto').onclick = () => {
    tween = null
    spin(!spinning)
  }
  $('home').onclick = () => frame(0)
  $('capture').onclick = () => {
    if (!current) return
    renderer.render(scene, metricCamera || camera)
    const c = document.createElement('canvas')
    c.width = canvas.width
    c.height = canvas.height
    const g = c.getContext('2d'),
      grad = g.createRadialGradient(
        c.width * 0.45,
        c.height * 0.36,
        0,
        c.width * 0.45,
        c.height * 0.36,
        Math.max(c.width, c.height) * 0.72
      )
    grad.addColorStop(0, '#506579')
    grad.addColorStop(0.58, '#293849')
    grad.addColorStop(1, '#10151d')
    g.fillStyle = grad
    g.fillRect(0, 0, c.width, c.height)
    g.drawImage(canvas, 0, 0)
    if (metricCamera) g.drawImage($('scale'), 0, 0)
    const label = manifests[active].file.replace('.glb', '') + '-' + (view + 1) + '.png'
    c.toBlob((b) => {
      if (!b) return
      const a = document.createElement('a')
      a.href = URL.createObjectURL(b)
      a.download = label
      a.click()
      setTimeout(() => URL.revokeObjectURL(a.href), 90000)
    })
  }
  canvas.onkeydown = (e) => {
    if (!current) return
    if (!['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', '+', '-', '=', 'Home', ' '].includes(e.key))
      return
    e.preventDefault()
    if (e.key === 'Home') return frame(0)
    if (e.key === ' ') return $('toggle').click()
    if (metricCamera) return
    tween = null
    spin(false)
    const v = new T.Spherical().setFromVector3(camera.position.clone().sub(controls.target))
    if (e.key === 'ArrowLeft') v.theta -= 0.12
    if (e.key === 'ArrowRight') v.theta += 0.12
    if (e.key === 'ArrowUp') v.phi -= 0.08
    if (e.key === 'ArrowDown') v.phi += 0.08
    if (['+', '='].includes(e.key)) v.radius *= 0.885
    if (e.key === '-') v.radius /= 0.885
    camera.position.setFromSpherical(v).add(controls.target)
    controls.update()
    invalidate()
  }
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) {
      last = performance.now()
      invalidate()
    }
  })
  choose(Math.max(0, ids.indexOf(new URLSearchParams(location.search).get('model'))))
}
try {
  setup()
} catch (e) {
  console.error(e)
  message(
    opened
      ? '전시실을 준비하지 못했습니다.'
      : 'WebGL 2를 시작할 수 없습니다. 하드웨어 가속을 확인해 주세요.',
    true
  )
  $('retry').onclick = () => location.reload()
}
