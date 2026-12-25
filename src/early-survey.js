// Load each set of paths and the building index before the rest of the street is ready.
import { buildings } from './world.js'
import district from '../data/district.json' with { type: 'json' }
if (buildings.length && district.context.length) performance.mark('survey-read')
