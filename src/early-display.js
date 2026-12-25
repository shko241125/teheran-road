import { prepareVehicle } from './vehicle-cache.js'
import { prepareStreet } from './street-cast.js'
import { primeDriver } from './display.js'
primeDriver(prepareVehicle())
prepareStreet()
