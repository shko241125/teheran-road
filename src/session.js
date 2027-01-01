import { walkBack, faceCar, byCar } from './walk-back.js'
import { courtYaw } from './glass-layout.js'
import { atGrove } from './grove-plan.js'
import { steelPoint, steelAngle, inAtrium } from './steel-plan.js'
import { glassPoint } from './glass-plan.js'
import { approach, atBay, halt } from './station-stop.js'
import { plazaGuide, turnToExit } from './plaza-route.js'
import { downstairs, stepPoint, stairHeading } from './square-plan.js'
import { clearSegment } from './wayfinding.js'
import { solid as blocked } from './clearance.js'
import { N, clamp, makeSim, stepTime as dt } from './sim.js'
import { center, bearing } from './world.js'
import { drive, addCharge, resetDrive, distance } from './driving.js'
import {
  relay,
  finishLine,
  stationBay,
  gates,
  trace,
  screens,
  lamps,
  badges,
  newSession,
  spawn,
  narrative,
  signalLines,
  stepCalibration,
  calibrationStats,
} from './episode.js'
import { fleet, installVehicle } from './vehicles.js'
import { checkpoint, rate } from './progress.js'
import { startBranch, updatePursuit } from './pursuit.js'
export { angleDelta, distance } from './driving.js'
export { relay, finishLine, stationBay, gates, trace, screens, lamps, badges, spawn } from './episode.js'

import { makeJunctions, controlJunctions } from './junctions.js'
export class Session {
  constructor(binary, save = () => {}, notify = () => {}, effect = () => {}) {
    this.sim = makeSim(binary)
    this.s = this.sim.s
    this.traffic = makeJunctions()
    installVehicle(this, 0)
    this.paint = fleet.map(() => 0)
    this.save = save
    this.notify = notify
    this.effect = effect
    this.summerBest = 0
    this.paperBest = 0
    this.paperReplies = 0
    this.echoScore = 0
    this.echoBest = 0
    this.echoSave = null
    this.rescueBest = 0
    this.rescueSave = null
    this.resumeData = null
    this.ratings = {}
    this.earned = 0
    this.best = 0
    this.record = 0
    this.bests = {}
    this.steeringAssist = true
    this.newRun()
  }
  get x() {
    return this.s[0]
  }
  get z() {
    return this.s[1]
  }
  get a() {
    return this.s[2]
  }
  get speed() {
    return Math.abs(this.s[3]) * 3.6
  }
  get activeCar() {
    return this.walk ? this.car : this
  }
  get objective() {
    const m = this.mission
    if (this.stage === 9 || this.stage === 8) return null
    if (this.stage === 7) return this.stories.echoDestination(this)
    if (this.stage === 6) return this.stories.rescueTarget(this)
    if (this.guide) return { x: this.guide.p[0], z: this.guide.p[1], stairs: !this.guide.car, foot: true }
    if (this.stage === 4 && this.pin) return this.pin
    if (this.stage === 4 && this.walk && (inAtrium(this.x, this.z, 0) || atGrove(this.x, this.z)))
      return null
    if (this.walk && this.stage !== 1) return this.car
    if (this.stage === 0) return trace[m.next] || stationBay
    if (this.stage === 1) return relay
    if (this.stage === 2) return this.activeCar
    if (this.stage === 3)
      return this.bus
        ? lamps[m.mark] || finishLine
        : m.opening?.gate && m.opening.gate === screens[m.mark]
          ? m.opening
          : screens[m.mark] || finishLine
    if (this.stage === 5) return gates[this.gate]
    return this.pin
  }
  get prompt() {
    if (this.stage === 5 && this.pace)
      return this.pace.rival.frames ? (this.pace.hide ? '기록차 켜기' : '기록차 끄기') : '목표 기록'
    if (this.stage === 9) return this.summer.prompt
    if (this.stage === 8) return this.stories.paperPrompt(this.paper)
    if (this.stage === 7) return this.stories.echoPrompt(this)
    if (this.stage === 6) return this.stories.rescuePrompt(this)
    if (this.walk && this.stage === 4 && this.grove) {
      const cue = this.gardenRules?.prompt(this)
      if (cue) return cue
    }
    if (this.walk && downstairs(this.x, this.z)) return this.guide ? '안내 끄기' : '계단 안내'
    if (this.stage === 4 && this.walk && !byCar(this)) return this.guide?.car ? '안내 끄기' : '차량 안내'
    if (this.stage === 1 && this.walk && distance(this, relay) < 3.15) return '조율 시작'
    if (this.stage === 1 && this.walk && distance(this, this.car) > 4.8) return '중계기 안내'
    return this.walk ? '탑승' : '하차'
  }
  get goal() {
    if (this.stage === 9) return this.summer.words[1]
    if (this.stage === 8) return this.stories.paperText(this)[1]
    return (this.stage === 6 ? this.stories.rescueText(this) : narrative(this))[1]
  }
  say(who, line, time = 4.6) {
    this.radio = { who, line, left: time, duration: time }
    this.effect('radio')
  }
  signal(type, point) {
    this.flash = { point, type, left: 0.68 }
    this.effect(type)
  }
  visitGrove() {
    this.newRun(true)
    this.s.set([58.01, 535, Math.PI / 2, 0, 0])
    this.car = { x: 57.9, z: 527.2, a: -Math.PI / 2 }
    this.walk = true
    this.resetCamera = true
  }
  visitSteel() {
    this.newRun(true)
    this.s.set([...steelPoint(-12, 16.6), -Math.PI / 2 - steelAngle, 0, 0])
    const [x, z] = steelPoint(-24.4, 18.6)
    this.car = { x, z, a: steelAngle }
    this.walk = true
    this.resetCamera = true
  }
  visitGlass() {
    this.newRun(true)
    this.s.set([...glassPoint(0, 37.8), -courtYaw, 0, 0])
    const [x, z] = glassPoint(-12, 35.3)
    this.car = { x, z, a: Math.PI / 2 - courtYaw }
    this.walk = true
    this.resetCamera = true
  }
  visitPlaza() {
    this.newRun(true)
    const [x, z] = stepPoint(-5.65)
    this.s.set([x, z, stairHeading, 0, 0])
    this.walk = true
    this.car = { x: x - 4.7, z: z + 4.4, a: stairHeading }
    this.resetCamera = true
  }
  startPaper() {
    this.stories.openPaper(this)
  }
  startEcho(data) {
    this.stories.startEcho(this, data)
  }
  startSide() {
    this.stories.startRescue(this)
  }
  rememberRescue() {
    this.rescueSave = this.stories.saveSide(this)
    this.save(this)
  }
  startReplay(route) {
    this.newRun()
    this.replayOnly = true
    this.mission.route = route
    this.mission.next = trace.length
    this.place(stationBay.z, 13.52)
    this.charge = 70
    startBranch(this)
  }
  startTrial(announce = true) {
    this.newRun(true)
    this.stage = 5
    this.gate = 0
    this.penalties = 0
    this.hits = 0
    this.place(74, -5.75, Math.PI + bearing(74))
    if (announce) this.notify('게이트 통과  ·  놓칠 때마다 5초 추가')
  }
  newRun(free = false) {
    this.replayOnly = false
    this.pace = null
    this.trialResult = false
    this.completed = false
    this.mission = newSession()
    this.newBadges = []
    this.grove = null
    this.summer = null
    this.paper = null
    this.echo = null
    this.rescue = null
    this.evaluation = null
    this.stage = free ? 4 : 0
    this.time = 0
    this.moving = false
    this.pin = null
    this.directions = null
    this.radio = null
    this.interaction = null
    this.charge = 40
    this.combo = 0
    this.comboTime = 0
    this.place(free ? clamp(this.z || spawn, -264, 2860) : spawn)
  }
  place(z, lane = 5.75, angle = bearing(z)) {
    this.s.set([center(z) + lane, z, angle, 0, 0])
    this.walk = false
    this.guide = null
    this.car = null
    this.heat = 0
    this.chaser = null
    this.bus = null
    this.resetCamera = true
    this.flash = null
    resetDrive(this)
    for (let i = 0; i < N; i++) {
      let j = 8 + 4 * i
      if (Math.abs(this.s[j] - z) < 9 && Math.abs(this.s[j + 2] - lane) < 3) this.s[j] -= 35
    }
  }
  recover(failed = false) {
    if (this.stage === 9) return this.summer.recover()
    if (this.stage === 8) return this.stories.openPaper(this)
    if (this.stage === 7)
      return this.stories.endingShot(this.echo) ? undefined : this.stories.restartEcho(this)
    if (this.stage === 6) {
      this.stories.resetRescue(this)
      return
    }
    const m = this.mission
    this.interaction = null
    if (!failed) m.recoveryCount++
    if (this.stage === 5) {
      this.place(
        this.gate ? gates[this.gate - 1].z + 10 : 74,
        -5.75,
        Math.PI + bearing(this.gate ? gates[this.gate - 1].z : 74)
      )
    } else if (this.stage === 1 || this.stage === 2) {
      this.place(stationBay.z, 13.52)
      if (this.stage === 2) {
        this.action()
        this.s[2] = Math.atan2(this.car.x - this.x, this.z - this.car.z)
      }
    } else if (this.stage === 3) {
      this.place(m.checkpoint?.z || stationBay.z, 9.6)
      startBranch(this, true)
    } else {
      const where =
        this.stage === 4
          ? clamp(this.z || spawn, -264, 2860)
          : m.next > 0
            ? trace[m.next - 1].z - 12
            : spawn
      this.place(where)
    }
  }
  remember() {
    const data = checkpoint(this)
    if (data) {
      this.resumeData = data
      this.save(this)
    }
  }
  reward(i, quiet = false) {
    if (!(this.earned & (1 << i))) this.newBadges.push(i)
    this.earned |= 1 << i
    this.save(this)
    if (!quiet) this.notify('배지 획득  ·  ' + badges[i])
  }
  finish() {
    const m = this.mission
    this.stage = 4
    this.chaser = null
    this.bus = null
    this.heat = 0
    this.radio = null
    this.s[3] = 0
    this.boostTime = 0
    this.evaluation = rate(this)
    if (!this.replayOnly) {
      this.resumeData = null
      this.ratings[m.route] = Math.max(this.ratings[m.route] || 0, this.evaluation.total)
      this.best = this.best ? Math.min(this.best, this.time) : this.time
      this.bests[m.route] = Math.min(this.bests[m.route] || Infinity, this.time)
    }
    this.reward(2, true)
    this.reward(m.route === 'escort' ? 3 : 4, true)
    if (!this.replayOnly && !m.collisions && !m.restarts && !m.recoveryCount && !m.resumes)
      this.reward(6, true)
    this.completed = true
    this.effect('finish')
  }
  startTuning() {
    const m = this.mission
    // Enter the service position at the front of the physical terminal.
    this.s.set([relay.x - 0.168, relay.z + 0.976, 0, 0, 0])
    this.resetCamera = true
    this.radio = null
    this.interaction =
      m.locks >= m.required
        ? { kind: 'choice' }
        : { kind: 'tuning', index: m.locks, phase: 0, misses: m.misses, cooldown: 0.14 }
    this.effect('open')
  }
  tune() {
    const f = this.interaction,
      m = this.mission
    if (f?.kind !== 'tuning' || f.cooldown > 0) return
    const { valid } = calibrationStats(f)
    if (!valid) {
      f.misses++
      m.misses++
      f.cooldown = 0.28
      f.error = true
      this.effect('miss')
      return
    }
    m.locks++
    f.index++
    f.cooldown = 0.24
    f.phase = 0
    f.error = false
    this.effect('clear')
    addCharge(this, 5)
    this.remember()
    if (m.locks >= m.required) {
      this.reward(1, true)
      this.interaction = { kind: 'choice' }
    }
  }
  choose(route) {
    if (this.interaction?.kind !== 'choice' || !['escort', 'decoy'].includes(route)) return
    this.mission.route = route
    this.interaction = null
    this.stage = 2
    this.s[2] = Math.atan2(this.car.x - this.x, this.z - this.car.z)
    this.resetCamera = true
    this.say(
      'isol',
      route === 'escort'
        ? '내 차를 따라오세요. 길은 제가 밝힐게요.'
        : '회수차에 제 신호를 보낼게요. 그 틈에 빠져나가세요.'
    )
    this.remember()
  }
  action() {
    if (this.stage === 9) return this.summer.action()
    if (this.stage === 8) return this.stories.paperAction(this)
    if (this.walk && this.stage === 4 && this.grove?.film) return this.gardenRules.startClock(this)
    if (this.walk && this.dodge?.tick < 26) return
    this.dodge = null
    if (this.walk && this.jump && (this.jump.air || this.jump.launch > 0)) return
    if (this.walk) this.jump = null
    if (this.stage === 7) return this.stories.echoAction(this)
    if (this.stage === 6) {
      this.stories.actRescue(this)
      return
    }
    if (this.interaction) {
      this.tune()
      return
    }
    if (this.stage === 5) {
      if (this.pace) return this.pace.toggle(this)
      this.notify('기록 도전 중에는 운전만 가능합니다')
      return
    }
    if (this.stage === 1 && this.walk && distance(this, relay) < 3.15) {
      this.startTuning()
      return
    }
    if (this.walk) {
      if (this.stage === 4 && this.grove && this.gardenRules?.prompt(this))
        return this.gardenRules.startClock(this)
      if (downstairs(this.x, this.z)) {
        this.guide = this.guide ? null : plazaGuide(this.x, this.z)
        turnToExit(this, true)
        if (this.guide) this.notify('전진하면 계단을 따라 올라갑니다')
        return
      }
      const board = this.stage === 4 ? byCar(this) : distance(this, this.car) <= 4.8
      if (this.stage === 4 && !board) {
        if (this.guide?.car) {
          this.guide = null
          return
        }
        this.guide = walkBack(this.x, this.z, this.car)
        if (this.guide) {
          faceCar(this, null, true)
          this.notify('전진하면 주차한 차까지 안내합니다')
          return
        }
      }
      if (!board) {
        const to = this.stage === 1 ? relay : this.car
        this.s[2] = Math.atan2(to.x - this.x, this.z - to.z)
        this.resetCamera = true
        this.notify(
          this.stage === 1 ? '중계기 방향으로 앞을 보고 걸어가세요' : '차 방향으로 걸어가 탑승하세요'
        )
        return
      }
      this.guide = null
      this.s.set([this.car.x, this.car.z, this.car.a, 0, 0])
      this.walk = false
      this.car = null
      this.resetCamera = true
      if (this.stage === 2) {
        startBranch(this)
        this.remember()
      }
    } else {
      if (this.speed > 8) {
        this.notify('브레이크로 정차한 뒤 내리세요')
        return
      }
      this.car = { x: this.x, z: this.z, a: this.a }
      const stepOut = Math.max(1.81, this.vehicle.width / 2 + 0.65)
      let side = this.stage === 1 ? 1 : -1
      for (let sign of [side, -side]) {
        let x = this.x + Math.cos(this.a) * stepOut * sign,
          z = this.z + Math.sin(this.a) * stepOut * sign
        if (!blocked(x, z, 0.36) && !downstairs(x, z)) {
          this.stun = 0
          this.boostTime = 0
          this.s.set([x, z, this.stage === 1 ? Math.atan2(relay.x - x, z - relay.z) : this.a, 0, 0])
          this.walk = true
          this.resetCamera = true
          this.effect('door')
          return
        }
      }
      this.car = null
      this.notify('더 넓은 곳에 정차하세요')
      return
    }
    this.effect('door')
  }
  update(controls = {}) {
    if (this.completed) return
    if (this.stage === 9) {
      if (this.radio && (this.radio.left -= dt) <= 0) this.radio = null
      controlJunctions(this)
      this.summer.advance(controls)
      return
    }
    if (this.stage === 8) {
      if (this.radio && (this.radio.left -= dt) <= 0) this.radio = null
      const command = this.stories.paperControls(this, controls)
      controlJunctions(this)
      drive(this, command)
      this.stories.updatePaper(this)
      return
    }
    if (this.stage === 7 && this.stories.endingShot(this.echo)) {
      controlJunctions(this)
      this.stories.rollCredits(this)
      return
    }
    if (this.interaction) {
      if (this.interaction.kind === 'tuning') {
        stepCalibration(this.interaction, dt)
        this.time += dt
      }
      return
    }
    if ((controls.gas || controls.turn || controls.boost) && !this.moving) {
      this.moving = true
      if (this.stage === 0) this.say(...signalLines[0])
    }
    if (this.moving && this.stage !== 4 && this.rescue?.phase !== 'reunion') this.time += dt
    if (this.radio && (this.radio.left -= dt) <= 0) this.radio = null
    if (this.flash && (this.flash.left -= dt) <= 0) this.flash = null
    if (this.grove?.film && this.stage === 4 && this.walk) {
      controlJunctions(this)
      this.gardenRules.advanceFilm(this)
      return
    }
    const m = this.mission
    if (
      this.stage === 0 &&
      !this.walk &&
      this.z < stationBay.z + 128 &&
      this.z > stationBay.z &&
      controls.brake
    )
      m.braking = true
    this.arrivalLimit = null
    if (this.stage === 0 && !this.walk) controls = approach(this, controls)
    if (this.stage === 1 && !this.walk) controls = { brake: true }
    if (this.stage === 1 && this.walk && controls.gas > 0 && distance(this, relay) < 1.55)
      controls = { ...controls, gas: 0 }
    if (this.stage === 2 && this.walk && controls.gas > 0 && distance(this, this.car) < 2.95)
      controls = { ...controls, gas: 0 }
    if (this.stage === 7) controls = this.stories.echoControls(this, controls)
    if (this.stage === 6) controls = this.stories.rescueControls(this, controls)
    if (this.guide) {
      if (controls.turn || controls.dodge || controls.gas < 0 || controls.boost) this.guide = null
      else if (this.guide.car) controls = faceCar(this, controls)
      else turnToExit(this)
    }
    controlJunctions(this)
    drive(this, controls)
    if (this.guide && (this.guide.car ? byCar(this) : !downstairs(this.x, this.z))) this.guide = null
    if (this.stage === 4 && this.walk && this.z < 565) this.gardenRules?.stepClock(this)
    if (this.stage === 0) this.scan()
    else if (this.stage === 3) updatePursuit(this)
    else if (
      this.stage === 4 &&
      this.pin &&
      distance(this, this.pin) < 9 &&
      clearSegment(this.x, this.z, this.pin.x, this.pin.z, this.walk ? 0.25 : 0.9)
    ) {
      this.pin = null
      this.directions = null
      this.notify('목적지에 도착했습니다')
    } else if (this.stage === 5) this.trial()
    else if (this.stage === 6) this.stories.updateRescue(this)
    else if (this.stage === 7) this.stories.updateEcho(this)
  }
  scan() {
    if (this.walk) return
    const m = this.mission,
      target = trace[m.next]
    if (target && this.z < target.z) {
      const hit = Math.abs(this.x - target.x) <= target.r
      this.signal(hit ? 'pickup' : 'lost', target)
      if (hit) {
        m.scans++
        addCharge(this, 22)
      }
      m.next++
      this.remember()
      this.say(...signalLines[m.next])
      if (m.next === trace.length && m.scans === trace.length) this.reward(5)
    }
    if (atBay(this)) {
      m.parkBonus = m.braking && this.x - center(this.z) > 9
      if (m.parkBonus) addCharge(this, 30)
      this.stage = 1
      halt(this)
      m.required = m.scans >= 4 ? 2 : m.scans >= 2 ? 3 : 4
      this.remember()
      this.reward(0)
      this.say(
        'control',
        m.parkBonus
          ? '정확히 세웠어. 중계기에서 파란 눈금을 맞춰 줘.'
          : '9번 출구 앞에 파란 중계기가 있어. 내려서 확인해 줘.'
      )
    }
  }
  trial() {
    this.pace?.sample(this)
    const gate = gates[this.gate]
    if (this.z < gate.z) return
    const pass = Math.abs(this.x - gate.x) <= 3.6
    if (pass) {
      this.hits++
      addCharge(this, 18)
      if (!this.pace) this.notify('통과  ·  ' + this.hits + '개 성공')
      this.signal('clear', gate)
    } else {
      this.penalties += 5
      if (!this.pace) this.notify('게이트 누락  ·  +5초')
      this.signal('miss', gate)
    }
    this.pace?.stamp(this, !pass)
    this.gate++
    if (this.gate === gates.length) {
      this.score = this.time + this.penalties
      if (!this.record || this.score < this.record) this.record = this.score
      this.stage = 4
      this.trialResult = true
      this.completed = true
      this.s[3] = 0
      this.boostTime = 0
      if (this.hits === gates.length) this.reward(7, true)
      this.pace?.finish(this)
      this.save(this)
      this.effect('finish')
    }
  }
}
