// Detailed rigs belong to inspection and on-foot play. The light cabin
// silhouette can be drawn independently on the first frame.
export { runner } from './haesol.js'
export { createHead } from './headgear.js'
export { seatedAscent } from './ascent.js'
export { drivingSuit } from './workwear.js'

// All these actions already wait for the on-foot rig. Share its request.
export { castView } from './cast-view.js'
export { createGarage } from './garage.js'
export { callHUD, callCamera, poseLastCall } from './last-call.js'
export { paperScene, paperCamera } from './paper-scene.js'
export { echoScene } from './echo-scene.js'
export { alleyDecor } from './courtyard.js'
export { hallMap } from './steel-map.js'
export { steelScene } from './steel-scene.js'
export { openSummer } from './summer.js'
export { summerScene } from './summer-scene.js'
export { summerPanel, summerHUD } from './summer-hud.js'
export * as stories from './stories.js'
export { lineMotion } from './diction.js'
export { equipWheel } from './handwheel.js'

export { openPace } from './pace-entry.js'
export { paceScene } from './pace-scene.js'
export { pacePanel, paceHud } from './pace-panel.js'

export { guest as readChallenge } from './pace.js'
