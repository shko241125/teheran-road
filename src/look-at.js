const clamp = (v) => Math.max(-1, Math.min(1, v))
// Exact solution for a second exponential following the first over a
// constant input interval. Even a long frame keeps the same time offset.
function follow(value, target, lead, dt, fast, slow) {
  const a = Math.exp(-fast * dt),
    b = Math.exp(-slow * dt)
  return target + (value - target) * b + ((lead - target) * slow * (a - b)) / (slow - fast)
}
// Normalised screen directions. The figure faces the player, so positive
// yaw and negative local eye X both indicate the viewer's right.
export function fixationTarget() {
  let x = 0,
    y = 0,
    lead = 0,
    lift = 0,
    turn = 0,
    pitch = 0
  const pose = { yaw: 0, pitch: 0, roll: 0, look: 0, down: 0, interest: 0 }
  function aim(u, v) {
    x = clamp(u)
    y = clamp(v)
  }
  function control(k) {
    if (k === 'ArrowLeft' || k === 'KeyA') aim(x - 0.44, y)
    else if (k === 'ArrowRight' || k === 'KeyD') aim(x + 0.44, y)
    else if (k === 'ArrowUp' || k === 'KeyW') aim(x, y - 0.44)
    else if (k === 'ArrowDown' || k === 'KeyS') aim(x, y + 0.44)
    else if (k === 'Space' || k === 'Home') aim(0, 0)
    else return false
    return true
  }
  function tick(dt) {
    // Let the eyes find a new target before the larger head movement.
    // Smooth both stages so a rapidly reversing pointer never snaps the neck.
    if (dt > 0) {
      turn = follow(turn, x, lead, dt, 25, 6.1)
      pitch = follow(pitch, y, lift, dt, 21, 5.4)
      lead += (x - lead) * (1 - Math.exp(-25 * dt))
      lift += (y - lift) * (1 - Math.exp(-21 * dt))
    }
    pose.yaw = 0.449 * turn
    pose.pitch = -0.222 * pitch
    pose.roll = 0.041 * turn - 0.022 * pitch
    pose.look = -clamp(0.57 * lead + 0.58 * (lead - turn))
    pose.down = 3.28 * lift + 1.53 * (lift - pitch)
    pose.interest = Math.min(1, Math.hypot(lead - turn, lift - pitch))
    return pose
  }
  return {
    aim,
    control,
    tick,
    get x() {
      return x
    },
    get y() {
      return y
    },
    reset() {
      x = y = lead = lift = turn = pitch = 0
      tick(0)
    },
  }
}

export function targetUI(stage) {
  const guide = document.getElementById('sightCue')
  const ring = document.getElementById('starCue')
  const target = fixationTarget()
  let lit = false
  function draw() {
    ring.style.left = 50 + 44 * target.x + '%'
    ring.style.top = 50 + 39 * target.y + '%'
    ring.hidden = target.x === 0 && target.y === 0
  }
  return {
    get active() {
      return lit
    },
    show(enabled) {
      lit = enabled
      stage.classList.toggle('sighting', lit)
      guide.hidden = !lit
      if (!lit) {
        target.reset()
        ring.hidden = true
      } else draw()
    },
    aim(e) {
      const box = stage.getBoundingClientRect()
      const dx = e.clientX - box.left - box.width * 0.5,
        dy = e.clientY - box.top - box.height * 0.5
      // A thumb can tap the centre to clear the light without a keyboard.
      if (Math.hypot(dx, dy) <= Math.min(28, Math.max(18, 0.05 * Math.min(box.width, box.height))))
        target.aim(0, 0)
      else target.aim(dx / (0.44 * box.width), dy / (0.39 * box.height))
      draw()
    },
    key(k) {
      const handled = target.control(k)
      if (handled) draw()
      return handled
    },
    tick: target.tick,
  }
}
