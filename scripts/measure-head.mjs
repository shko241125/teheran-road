import * as curves from '../src/cranium.js'
import * as eyes from '../src/eye-motion.js'
import { mouthStudy } from './mouth-study.mjs'
import { writeFileSync } from 'node:fs'
import { pathToFileURL } from 'node:url'
// Mean and standard deviation, younger group in the open access table.
// Only aggregate dimensions go into this design check. No individual scan.
export const reference = {
  facialHeight: [187.05, 8.2],
  noseHeight: [51.88, 2.74],
  lowerFace: [62.6, 4.27],
  philtrum: [12.94, 2.09],
  intercanthal: [36.29, 3.17],
  pupils: [61.28, 2.99],
  binocular: [88.81, 4.11],
  aperture: [9.16, 1.18],
  upperLip: [6.91, 1.26],
  lowerLip: [9.58, 1.41],
  bridgeAngle: [145.61, 5.02],
  noseAngle: [108.32, 8.79],
  chinAngle: [143.58, 10.48],
}
// Coordinates correspond to features of the project's own illustration.
// These are repeatable design markers, not a reconstruction of a scan.
export function facialMeasurements(
  { skinPoint, scale, physicalX, vertical } = curves,
  { orbital, centre, aperture } = eyes
) {
  const marks = {
    Tr: 191,
    G: 465,
    N: 550,
    Pn: 761,
    Sn: 831,
    Ls: 897,
    Stm: 940.5,
    Li: 989,
    B: 1015,
    Pg: 1084,
    Me: 1176,
  }
  const points = Object.fromEntries(
    Object.entries(marks).map(([name, h]) => [
      name,
      skinPoint(0, h)
        .slice(1)
        .map((x) => x * 1000),
    ])
  )
  const vector = (a, b) => points[a].map((x, i) => x - points[b][i])
  const dist = (a, b) => Math.hypot(...vector(a, b))
  const angle = (a, b, c) => {
    const [x, y] = vector(a, b),
      [u, v] = vector(c, b)
    return (Math.acos((x * u + y * v) / (dist(a, b) * dist(c, b))) * 180) / Math.PI
  }
  const at = (s, u) => {
    const { x, top, bottom } = orbital(s, u),
      [high, low] = aperture(0, 0)
    const a = top + (bottom - top) * high,
      b = bottom - (bottom - top) * low
    return [physicalX(x * scale, (a + b) / 2), vertical(a) - vertical(b)]
  }
  const gap = (u) => at(1, u)[0] - at(-1, u)[0]
  const pupil = (s) => physicalX(centre(s) * scale, 565)
  const output = {
    facialHeight: dist('Tr', 'Me'),
    noseHeight: dist('N', 'Sn'),
    lowerFace: dist('Sn', 'Me'),
    philtrum: dist('Sn', 'Ls'),
    intercanthal: gap(0),
    pupils: pupil(1) - pupil(-1),
    binocular: gap(1),
    aperture: (at(1, 0.5)[1] + at(-1, 0.5)[1]) * 0.5,
    upperLip: dist('Ls', 'Stm'),
    lowerLip: dist('Stm', 'Li'),
    bridgeAngle: angle('G', 'N', 'Pn'),
    noseAngle: angle('Pn', 'Sn', 'Ls'),
    chinAngle: angle('Li', 'B', 'Pg'),
  }
  return {
    marks,
    points,
    values: Object.fromEntries(Object.entries(output).map(([k, v]) => [k, +v.toFixed(2)])),
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const { points, marks, values } = facialMeasurements()
  const poses = mouthStudy()
  const report = {
    description:
      'Approximate rest-surface design markers. Landmarks on the drawing are estimates. Distances are millimetres, angles are degrees. These are not clinical measurements.',
    reference: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7875215/',
    crowns: 'https://pubmed.ncbi.nlm.nih.gov/28875000/',
    upperArch:
      'Visible enamel area in square mm with parallel projection at 7 samples per mm. Outside counts visible samples beyond the moving lip seam.',
    marks,
    points,
    measurements: Object.fromEntries(
      Object.entries(values).map(([k, value]) => [k, { value, mean: reference[k][0], sd: reference[k][1] }])
    ),
    checks: poses.length,
    outside: poses.reduce((s, p) => s + p.outside, 0),
    poses,
  }
  console.log(values, { poses: poses.length, outside: report.outside })
  if (process.argv.includes('--report'))
    writeFileSync('docs/simulation/head20-geometry.json', JSON.stringify(report, null, 2) + '\n')
}
