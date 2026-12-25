import * as T from 'three'
import { skyline } from './skyline.js'
import { atmosphere } from './sky.js'
import { buildCity } from './city.js'
import mapData from '../data/corridor.json' with { type: 'json' }
let first
export function firstStreet() {
  if (first) return first
  performance.mark('town-start')
  const scene = new T.Scene()
  const render = atmosphere(scene)
  const drawSkyline = skyline(scene)
  const updateCity = buildCity(scene, mapData.west?.seam)
  performance.mark('town-ready')
  return (first = { scene, render, drawSkyline, updateCity })
}
