import { glassPoint } from './glass-plan.js'
export const courtYaw = Math.atan2(0.73105526824, 0.68231825036)
export const planters = [
  [-20.4, 16.4, 6.8, 2.2],
  [-13.7, 23.8, 7.1, 2.8],
  [14.5, 18.5, 5.4, 2.34],
  [7.8, 27.1, 4.44, 2.05],
  [-6.4, 33, 5.5, 2.27],
  [4.9, 36.3, 4.9, 2.36],
]
export const supports = [-7.86, 7.86]
export const posts = [-7.5, -4.55, 4.55, 7.5]
export function courtFixtures(add) {
  const block = (u, v, w, d, h) => add(...glassPoint(u, v), courtYaw, w, d, h)
  for (const [u, v, w, d] of planters) {
    block(u, v, w, d, 0.62)
    block(u, v, 0.38, 0.38, 6.5)
  }
  for (const u of supports) block(u, 16, 0.61, 0.61, 4.14)
  for (const u of posts) block(u, 21.2, 0.19, 0.19, 0.92)
  block(0, 11.4, 16, 0.59, 3.6)
}
