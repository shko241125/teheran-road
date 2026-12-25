// Optional episodes load with their rigs before the first command is accepted.
export {
  openPaper,
  paperAction,
  paperText,
  paperPrompt,
  paperControls,
  updatePaper,
  paperCoach,
  route as paperRoute,
} from './paper.js'
export {
  startEcho,
  endingShot,
  rollCredits,
  echoDestination,
  echoPrompt,
  echoAction,
  echoControls,
  updateEcho,
  restartEcho,
} from './echo.js'
export {
  startRescue,
  rescueTarget,
  rescuePrompt,
  rescueText,
  resetRescue,
  actRescue,
  rescueControls,
  updateRescue,
  saveSide,
} from './rescue.js'
export { echoCoach, echoText } from './echo-cues.js'
export { instructions, alleyHUD, alleyEnding } from './alley-hud.js'
export { echoHUD, echoEnding } from './echo-hud.js'
export { loadSide } from './rescue.js'
