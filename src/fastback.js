import dimensions from '../data/model-proportions.json' with { type: 'json' }
// Measured technical specifications constrain the model in metres. Only
// relative overhangs are estimated from the profile image. The wheelbase in
// that photograph is affected by perspective and is not used as a scale.
const d = dimensions.coupe
const { profile: p } = d
const noseSide = p.frontHub - p.nose,
  tailSide = p.tail - p.rearHub
const overhang = ((d.length - d.wheelbase) * noseSide) / (noseSide + tailSide)
const front = (overhang - d.length / 2) / 1000
function tyre({ rimInches, rimWidthInches, tyreWidth, aspectPercent, rotorDiameter, rotorDepth, pistons }) {
  const rim = rimInches * 0.0254 * 0.5
  const radius = rim + ((tyreWidth / 1000) * aspectPercent) / 100
  return {
    width: tyreWidth / 1000,
    radius,
    rim,
    rimWidth: rimWidthInches * 0.0254,
    clearance: radius + 0.041,
    rotor: rotorDiameter / 2000,
    depth: rotorDepth / 1000,
    pistons,
  }
}
export const fastback = {
  length: d.length / 1000,
  width: d.width / 1000,
  height: d.height / 1000,
  mirrors: d.widthWithMirrors / 1000,
  axles: {
    front,
    back: front + d.wheelbase / 1000,
    frontTrack: d.front.track / 2000,
    rearTrack: d.rear.track / 2000,
    ...tyre(d.front),
    rear: tyre(d.rear),
  },
}
