// Synchronous entry for headless simulations. In a browser the same
// missions arrive with the on-foot characters in crew-kit.js.
import { Session } from './session.js'
import * as rules from './grove-story.js'
import * as stories from './stories.js'
export * from './session.js'
export class Game extends Session {
  stories = stories
  gardenRules = rules
}
