// This small entry is inlined once in the web page, and all dependencies
// share the exact same URLs as the main renderer.
import { prepareVehicle } from './vehicle-cache.js'
import { prepareStreet } from './street-cast.js'
prepareVehicle()
prepareStreet()
