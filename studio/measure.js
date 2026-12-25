import * as T from 'three'

// All dimensions are evaluated in the GLB rest pose, in world space.
// Use the current projection to place dimension lines after a resize.
const mm = (n) => Math.round(1000 * n)
const format = (n) => mm(n).toLocaleString('ko-KR') + ' mm'
function joint(root, name) {
  const p = root.getObjectByName(name)
  if (!p) throw Error('Missing joint ' + name)
  return p.getWorldPosition(new T.Vector3())
}
export function measurements(root, vehicle) {
  root.updateMatrixWorld(true)
  const box = new T.Box3().setFromObject(root, true)
  const size = box.getSize(new T.Vector3())
  const middle = box.getCenter(new T.Vector3())
  const height = size.y
  const common = { middle, height, width: vehicle ? size.z : size.x, vehicle }
  if (vehicle) {
    const hubs = []
    root.traverse((n) => {
      if (/^knuckle(_|$)/.test(n.name)) hubs.push(n.getWorldPosition(new T.Vector3()))
    })
    if (hubs.length !== 4) throw Error('Both axles are required')
    const front = Math.min(...hubs.map((h) => h.z)),
      rear = Math.max(...hubs.map((h) => h.z))
    return {
      ...common,
      front,
      rear,
      labels: { length: mm(size.z), height: mm(height), axles: mm(rear - front) },
    }
  }
  const points = ['shoulder', 'shin'].map((key) => {
    const l = joint(root, key + '_L'),
      r = joint(root, key + '_R')
    return l.add(r).multiplyScalar(0.5)
  })
  points.splice(1, 0, joint(root, 'hips'))
  const names = ['어깨', '골반', '무릎']
  return {
    ...common,
    joints: points.map((p, i) => [names[i], p.y - box.min.y]),
    labels: {
      height: mm(height),
      meanShoulder: mm(points[0].y - box.min.y),
      hip: mm(points[1].y - box.min.y),
      meanKnee: mm(points[2].y - box.min.y),
    },
  }
}
export function engineeringView(layer, metrics, ratio) {
  const { width: w, height: h, vehicle, middle } = metrics
  const W = layer.clientWidth,
    H = layer.clientHeight
  const small = W < 540 || H < 440
  const inset = small ? 20 : 60
  const lineGap = small ? 22 : 34
  const availableX = Math.max(60, W - 2 * inset - (vehicle ? lineGap + 14 : small ? 157 : 260))
  const availableY = Math.max(90, H - (small ? 138 : 234))
  const scale = Math.min(availableY / h, availableX / w)
  const cx = W * 0.5 - (vehicle ? lineGap * 0.58 : small ? 7 : 8)
  const cy = H * 0.5 + (small ? 13 : 24)
  const left = cx / scale,
    top = cy / scale
  const cam = new T.OrthographicCamera(-left, W / scale - left, top, top - H / scale, 0.005, 40)
  cam.position.copy(middle)
  if (vehicle) cam.position.x -= 7
  else cam.position.z -= 5
  cam.lookAt(middle)
  cam.updateMatrixWorld()
  layer.width = Math.round(W * ratio)
  layer.height = Math.round(H * ratio)
  const g = layer.getContext('2d')
  g.setTransform(layer.width / W, 0, 0, layer.height / H, 0, 0)
  g.lineCap = 'round'
  const pale = '#d6eafa',
    accent = '#d0fe6a'
  function line(x, y, a, b, color = pale, dash = false) {
    g.strokeStyle = color
    g.setLineDash(dash ? [3, 4] : [])
    g.beginPath()
    g.moveTo(x, y)
    g.lineTo(a, b)
    g.stroke()
  }
  const describe = []
  function tag(x, y, text, vertical = false, c = accent) {
    describe.push(text)
    g.save()
    g.translate(x, y)
    if (vertical) g.rotate(-Math.PI / 2)
    g.font = '700 ' + (small ? 11 : 15) + 'px ui, sans-serif'
    g.textAlign = 'center'
    g.textBaseline = 'middle'
    const l = g.measureText(text).width * 0.5 + (small ? 5 : 9),
      b = small ? 10 : 14
    g.fillStyle = '#101620ed'
    g.beginPath()
    if (g.roundRect) g.roundRect(-l, -b, 2 * l, 2 * b, 4)
    else g.rect(-l, -b, 2 * l, 2 * b)
    g.fill()
    g.fillStyle = c
    g.fillText(text, 0, 0.3)
    g.restore()
  }
  function horizontal(x1, x2, y, text) {
    line(x1, y, x2, y, accent)
    for (const p of [x1, x2]) line(p - 3, y + 4, p + 3, y - 4, accent)
    tag((x1 + x2) * 0.5, y, text)
  }
  const x1 = cx - w * scale * 0.5,
    x2 = cx + w * scale * 0.5,
    y1 = cy - h * scale * 0.5,
    y2 = cy + h * scale * 0.5
  const vx = vehicle ? x2 + lineGap : x1 - lineGap
  line(vx, y1, vx, y2, accent)
  for (const y of [y1, y2]) {
    line(vx - 4, y + 3, vx + 4, y - 3, accent)
    line(vx, y, cx, y, pale + '85', true)
  }
  tag(vx, cy, format(h), true)
  if (vehicle) {
    const axisA = cx + (metrics.front - middle.z) * scale,
      axisB = cx + (metrics.rear - middle.z) * scale
    const y0 = y1 - lineGap,
      y3 = y2 + lineGap
    horizontal(x1, x2, y0, '전장 ' + format(w))
    horizontal(axisA, axisB, y3, '축거 ' + format(metrics.rear - metrics.front))
    for (const x of [x1, x2]) line(x, y0, x, cy, pale + '98', true)
    for (const x of [axisA, axisB]) line(x, y3, x, y2 - 0.34 * scale, pale + '9c', true)
  } else {
    for (const [key, y] of metrics.joints) {
      const py = y2 - y * scale,
        q = Math.min(W - (small ? 52 : 100), x2 + (small ? 46 : 93))
      line(cx + 1, py, q, py, pale + 'be', true)
      g.fillStyle = accent
      g.beginPath()
      g.arc(cx, py, 2.5, 0, 2 * Math.PI)
      g.fill()
      tag(q, py, key + ' ' + format(y), false, pale)
    }
  }
  layer.setAttribute('aria-label', describe.join(', '))
  return cam
}
