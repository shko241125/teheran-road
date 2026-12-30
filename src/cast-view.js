import * as T from 'three'
import { cast as people } from './cast-list.js'
import { dogPortrait } from './bori.js'
const cast = [
  ...people,
  {
    id: 'bori',
    rescue: true,
    name: '보리',
    place: '달빛 사진관',
    line: '빗속에서 작은 발자국이 끊겼다. 손을 내밀자 노란 목줄에 달린 이름표가 살짝 흔들렸다.',
  },
  {
    id: 'reunion',
    rescue: true,
    name: '노란 우산',
    place: '역삼역 정류장',
    line: '“보리야, 집에 가자.” 낯익은 목소리가 들리자 보리의 꼬리가 더 빠르게 흔들렸다.',
  },
]

const by = (id) => document.getElementById(id)
function portraitRoom() {
  const scene = new T.Scene()
  const camera = new T.PerspectiveCamera(27, 1, 0.03, 40)
  const center = { value: new T.Vector2() }
  const back = new T.Mesh(
    new T.PlaneGeometry(2, 2),
    new T.ShaderMaterial({
      depthTest: false,
      depthWrite: false,
      uniforms: { center },
      vertexShader: 'void main(){gl_Position=vec4(position.xy,1.,1.);}',
      fragmentShader: `
      uniform vec2 center;
      void main(){
        vec2 p=(gl_FragCoord.xy-center.xy)/max(100.,center.y);
        vec3 c=mix(vec3(.028,.054,.097),vec3(.17,.34,.4),exp(-dot(p,p)*1.45));
        c+=vec3(.14,.076,.08)*exp(-dot(p-vec2(.48,.2),p-vec2(.48,.2))*3.);
        c+=vec3(.09,.14,.15)*(1.-smoothstep(.0,.013,abs(length(p)-.70)))*.34;
        c+=.016*fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453);
        gl_FragColor=vec4(c,1.);
      }`,
    })
  )
  back.frustumCulled = false
  back.renderOrder = -1
  const key = new T.DirectionalLight(0xffeee0, 2.18)
  key.position.set(-3, 4, 4)
  const rim = new T.DirectionalLight(0xa7eaff, 3.2)
  rim.position.set(2, 3, -3)
  const shade = new T.Mesh(
    new T.PlaneGeometry(1.4, 0.8),
    new T.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      vertexShader: `varying vec2 p;void main(){p=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
      fragmentShader: `varying vec2 p;void main(){gl_FragColor=vec4(.02,.04,.07,.68*exp(-20.*dot(p,p)));}`,
    })
  )
  shade.rotation.x = -Math.PI / 2
  scene.add(back, shade, key, rim, new T.HemisphereLight(0xf1f7ff, 0xc5bdc8, 1.68))
  return { scene, camera, center }
}

export function castView(renderer, pool, leave) {
  const sheet = by('castSheet'),
    area = by('castFrame')
  const { scene, camera, center } = portraitRoom()
  let index = 0,
    zoom = false,
    walking = false,
    turn = 0,
    drag,
    actor,
    version = 0
  function setControls() {
    sheet.classList.toggle('closeup', zoom)
    by('castZoom').setAttribute('aria-pressed', String(zoom))
    by('castFull').setAttribute('aria-pressed', String(!zoom))
    by('castWalk').setAttribute('aria-pressed', String(walking))
    by('castWalk').textContent =
      cast[index].id === 'reunion' ? (walking ? '기다리기' : '반기기') : walking ? '멈추기' : '걷기'
  }
  function select(i) {
    const request = ++version
    index = (i + cast.length) % cast.length
    const p = cast[index]
    actor?.root.removeFromParent()
    actor = null
    turn = p.id === 'bori' ? 0.13 : p.id === 'reunion' ? 0.25 : -0.18
    drag = null
    by('castTotal').textContent = '/ ' + cast.length
    by('castHelp').textContent = p.rescue
      ? '보리 찾기를 누르면 두 번째 임무가 시작됩니다.'
      : '거리에서 만나면 자유 주행으로 전환됩니다.'
    by('castMeet').textContent = p.rescue ? '보리 찾기' : '거리에서 만나기'
    by('castName').textContent = p.name
    by('castPlace').textContent = p.place
    by('castLine').textContent = p.line
    by('castNumber').textContent = String(index + 1).padStart(2, '0')
    by('castMeet').disabled = true
    by('castRetry').hidden = true
    by('castStatus').hidden = false
    by('castStatus').textContent = '인물을 불러오는 중'
    setControls()
    if (p.rescue) pool.cancel()
    const task = p.rescue ? dogPortrait(p.id) : pool.get(p.id)
    task
      .then((model) => {
        if (request !== version) return
        actor = model
        actor.attach?.()
        const root = actor.root
        root.visible = true
        root.position.set(0, 0, 0)
        scene.add(root)
        actor.pose(walking ? 'walk' : 'idle', 0, 1, true)
        by('castMeet').disabled = false
        by('castStatus').hidden = true
      })
      .catch((error) => {
        if (location.search.includes('qa')) console.warn(error)
        if (request !== version) return
        by('castStatus').textContent = '인물을 불러오지 못했습니다'
        by('castRetry').hidden = false
      })
  }
  function close(meet = false) {
    version++
    pool.cancel()
    actor?.root.removeFromParent()
    actor = null
    document.body.classList.remove('inCast')
    sheet.close()
    leave(meet ? cast[index] : null)
  }
  sheet.oncancel = (e) => {
    e.preventDefault()
    close()
  }
  by('castBack').onclick = () => close()
  by('castMeet').onclick = () => close(true)
  by('castNext').onclick = () => select(index + 1)
  by('castPrev').onclick = () => select(index - 1)
  by('castRetry').onclick = () => select(index)
  by('castZoom').onclick = () => {
    zoom = true
    setControls()
  }
  by('castFull').onclick = () => {
    zoom = false
    setControls()
  }
  by('castWalk').onclick = () => {
    walking = !walking
    setControls()
  }
  sheet.onkeydown = (e) => {
    if (e.code === 'ArrowRight' || e.code === 'ArrowLeft') {
      e.preventDefault()
      if (!e.repeat) select(index + (e.code === 'ArrowRight' ? 1 : -1))
    }
  }
  area.onpointerdown = (e) => {
    if (e.button !== 0 || drag) return
    area.setPointerCapture(e.pointerId)
    drag = { id: e.pointerId, x: e.clientX, start: turn }
  }
  area.onpointermove = (e) => {
    if (drag?.id === e.pointerId) turn = drag.start + (e.clientX - drag.x) * 0.012
  }
  area.onlostpointercapture = () => {
    drag = null
  }
  return {
    get open() {
      return sheet.open
    },
    enter(id) {
      walking = id === 'reunion'
      zoom = false
      document.body.classList.add('inCast')
      sheet.showModal()
      select(
        Math.max(
          0,
          cast.findIndex((p) => p.id === id)
        )
      )
    },
    draw(dt) {
      if (actor) {
        actor.root.rotation.y = turn
        actor.pose(walking ? 'walk' : 'idle', dt)
      }
      const r = area.getBoundingClientRect()
      if (!r.width || !r.height) return
      const cx = r.left + r.width * 0.5,
        cy = r.top + r.height * 0.5
      const dpr = renderer.getPixelRatio()
      center.value.set(cx * dpr, (innerHeight - cy) * dpr)
      const dog = cast[index].id === 'bori',
        pair = cast[index].id === 'reunion'
      const y = dog
        ? zoom
          ? 0.564
          : 0.418
        : pair
          ? zoom
            ? 1.49 - (actor?.drop || 0)
            : 1.14 - (actor?.drop || 0) * 0.42
          : zoom
            ? 1.505
            : 0.89
      const span = dog
        ? Math.max((zoom ? 0.64 : 1.08) / r.height, (zoom ? 0.6 : 1.18) / r.width)
        : pair
          ? Math.max((zoom ? 1.08 : 2.79) / r.height, (zoom ? 1.03 : 2.06) / r.width)
          : Math.max((zoom ? 0.61 : 2.04) / r.height, (zoom ? 0.48 : 1.16) / r.width)
      const d = (innerHeight * span) / (2 * Math.tan((camera.fov * Math.PI) / 360))
      camera.position.set(0, y + (zoom ? 0.05 : 0.28), d + (dog ? 0.28 : 0))
      camera.lookAt(0, y, 0)
      camera.setViewOffset(
        innerWidth,
        innerHeight,
        innerWidth / 2 - cx,
        innerHeight / 2 - cy,
        innerWidth,
        innerHeight
      )
      renderer.setViewport(0, 0, innerWidth, innerHeight)
      renderer.info.reset()
      renderer.render(scene, camera)
    },
  }
}
