import * as T from 'three'

// The six drawings are made with two inks. Leave the common reticle
// transparent so both inks can be seen along a single line of sight.
const gold = '#ffb442',
  mint = '#5fffe4'
export function inkPlate(i, near) {
  const c = document.createElement('canvas')
  c.width = 900
  c.height = 540
  const pen = c.getContext('2d', { willReadFrequently: true })
  pen.translate(450, 270)
  const ink = near ? gold : mint
  pen.lineCap = 'round'
  pen.lineJoin = 'round'
  function trace(path, w = 6, fill = 0) {
    if (typeof path === 'string') path = new Path2D(path)
    if (fill) {
      pen.globalAlpha = fill
      pen.fillStyle = ink
      pen.fill(path)
    }
    pen.shadowColor = ink
    pen.strokeStyle = ink
    pen.lineWidth = w * 2.75
    pen.shadowBlur = w * 3
    pen.globalAlpha = 0.24
    pen.stroke(path)
    pen.shadowBlur = w
    pen.globalAlpha = 0.88
    pen.lineWidth = w * 1.64
    pen.stroke(path)
    pen.globalAlpha = 1
    pen.shadowBlur = 0
    pen.lineWidth = w * 0.68
    pen.strokeStyle = near ? '#fffce0' : '#ecffff'
    pen.stroke(path)
  }
  function dot(x, y, r, w, fill) {
    const p = new Path2D()
    p.arc(x, y, r, 0, Math.PI * 2)
    trace(p, w, fill)
  }
  function star(x, y, r) {
    pen.save()
    pen.translate(x, y)
    pen.scale(r / 10, r / 10)
    trace('M-11 0 Q-1 -1 0 -13 Q1 -1 11 0 Q1 1 0 13 Q-1 1 -11 0Z', 2.6, 0.54)
    pen.restore()
  }
  if (i === 0) {
    if (near) {
      trace('M-305 -24 L-179 109 L156 109 L304 -24 L27 53 L-23 53 Z', 8, 0.31)
      trace('M-300 -21 L-239 62 L-62 43 M158 105 L69 43 M-27 53 L-174 105', 4)
      trace('M-98 147 Q-68 128 -39 147 T19 147 T77 147 T135 147 T193 147', 4.8)
      trace('M-235 183 Q-205 164 -176 183 T-118 183', 3)
      star(175, -153, 18)
      star(222, -114, 8)
      star(-345, 80, 11)
    } else {
      trace('M-136 17 L-5 -189 L132 17 M-5 -188 L-5 -48', 7, 0.19)
      trace('M-7 -180 L-91 -26 M30 -87 L78 -16', 3.2)
      trace('M-5 -174 L-91 -138 L-5 -120 Z', 4.8, 0.5)
      trace('M-288 -17 L-104 -40 M289 -16 L104 -40', 4.8)
      trace('M-303 145 Q-273 126 -244 145 T-186 145 T-128 145 M204 178 Q234 159 263 178 T321 178', 5.3)
      star(-240, -145, 14)
      dot(-191, -106, 8, 4)
      star(292, 85, 12)
    }
  } else if (i === 1) {
    if (near) {
      trace(
        'M-273 35 V-96 Q-273 -154 -220 -154 H186 Q237 -154 254 -103 L277 35 M-268 -82 H251 M-214 -75 V14 M-127 -75 V14 M-46 -75 V14 M55 -75 V14 M142 -75 V14 M178 -75 L194 14',
        7
      )
      trace('M-184 -155 V-179 H-36 V-155 M-252 -45 H-232 M229 -15 H258', 5)
      // Seven-segment destination display, 219.
      trace('M61 -133 H84 V-117 H61 V-101 H84 M98 -133 H108 V-101 M128 -101 H151 V-133 H128 V-117 H151', 6)
      trace('M-305 2 H-344 M-306 -34 H-374 M-310 45 H-334', 5)
      star(-310, -122, 19)
      star(194, 170, 10)
    } else {
      trace(
        'M-272 33 H277 V94 Q277 112 251 112 H206 C200 35 106 35 99 112 H-103 C-110 35 -201 35 -208 112 H-250 Q-272 112 -272 94Z',
        7,
        0.18
      )
      trace('M-79 68 H79 M-76 85 H35 M-222 75 H-246 M228 75 H252', 5)
      for (const x of [-155, 153]) {
        dot(x, 115, 36, 8)
        dot(x, 115, 10, 5, 0.9)
      }
      trace('M-307 157 H264 M-262 179 H-145 M-27 179 H103', 4.7)
      star(315, -84, 19)
      star(289, -137, 8)
    }
  } else {
    pen.save()
    if (!near) pen.rotate(Math.PI)
    trace('M-199 -73 Q-100 -201 42 -144 Q118 -112 181 -81 Q113 -53 48 -34 Q-91 7 -199 -73 Z', 7, 0.15)
    trace(
      'M160 -86 Q221 -150 283 -141 Q266 -96 236 -71 Q263 -35 270 5 Q218 -7 158 -74 M225 -79 L260 -112 M226 -61 L249 -28',
      6,
      0.13
    )
    trace(
      'M-59 -147 Q5 -218 103 -180 L38 -145 M-38 -26 Q-11 4 44 2 L24 -27 M-112 -129 Q-71 -88 -110 -34',
      5,
      0.16
    )
    trace('M-44 -96 Q23 -96 54 -68 Q-8 -49 -44 -96 M74 -109 L116 -88 M88 -63 L124 -74', 4)
    dot(-146, -84, 8, 5, 1)
    dot(-230, -129, 7, 4)
    dot(-260, -166, 14, 4)
    star(206, -183, 13)
    star(337, -68, 10)
    pen.restore()
  }
  // Concentric rings only align at the intended side of the aquarium.
  if (near) dot(0, 0, 22, 5)
  else dot(0, 0, 6, 6, 1)
  const map = new T.CanvasTexture(c)
  map.colorSpace = T.SRGBColorSpace
  map.anisotropy = 4
  return map
}
