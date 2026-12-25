import * as T from 'three'
import { prime } from './prime.js'
import { lighting } from './lighting.js'
let opened
export function display() {
  if (opened) return opened
  const lite = new URLSearchParams(location.search).get('lite') === '1'
  const touch = matchMedia('(pointer:coarse)').matches
  const canvas = document.getElementById('game')
  let renderer
  try {
    renderer = new T.WebGLRenderer({
      canvas,
      antialias: !touch && !lite,
      powerPreference: 'high-performance',
    })
  } catch (e) {
    window.startupIssue('WebGL 2를 시작할 수 없습니다. 브라우저의 하드웨어 가속을 확인해 주세요.')
    throw e
  }
  renderer.info.autoReset = false
  const camera = new T.PerspectiveCamera(61, 1, 0.075, 1800)
  performance.mark('context')

  return (opened = { renderer, camera, canvas, lite, touch })
}
export function primeDriver(car) {
  if (opened || !car) return
  const screen = display()
  const { renderer, camera, lite } = screen
  const lights = new T.Scene()
  lighting(lights)
  prime(renderer, lights, camera, !lite, car.root)
  screen.painted = car
}
