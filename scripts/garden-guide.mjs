// Run after the six-screen --grove test to update the gallery walkthrough.
import { readFileSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { axis, top, toe, end, beds, pools, kiosks, roundBeds } from '../src/grove-plan.js'
import { stamps } from '../src/grove-story.js'
import { platforms } from '../src/grove-steps.js'
const base = fileURLToPath(new URL('../', import.meta.url))
const survey = JSON.parse(readFileSync(base + 'data/centerfield.json', 'utf8'))
const run = JSON.parse(readFileSync(base + 'docs/simulation/clock34.json', 'utf8')).find(
  (r) => r.width === 390
)
if (!run.measures.route?.length || !run.shots.at(-1).won || run.shots.at(-1).walk)
  throw Error('Complete the 390px touch run before publishing the guide')
const outline = {
  axis,
  top,
  toe,
  end,
  beds,
  pools,
  kiosks,
  roundBeds,
  stamps,
  treads: platforms().map(([x]) => +x.toFixed(3)),
}
const measured = { width: run.width, height: run.height, route: run.measures.route }
writeFileSync(
  base + 'gallery/v34/survey.js',
  '// Regenerate with node scripts/garden-guide.mjs. Map data © OpenStreetMap contributors, ODbL 1.0.\nconst garden=' +
    JSON.stringify({ survey, outline, measured }) +
    '\n'
)
console.log('Survey rings', survey.ways.length, 'waypoints', measured.route.length)
