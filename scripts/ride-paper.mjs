// Draw from a camera capture and local fonts. Test the JPEG itself by
// reading the QR back out of it at a reduced resolution.
export async function printPass({ img, pass, modules }) {
  const art = document.createElement('canvas')
  art.width = 1080
  art.height = 1350
  const p = art.getContext('2d', { alpha: false, willReadFrequently: true })
  const ink = '#101923',
    lime = '#d1fc55',
    paper = '#fbf9ef',
    muted = '#57636c'
  const night = pass.sky === 'shower'
  function rect(x, y, w, h, c, r = 0) {
    p.fillStyle = c
    p.beginPath()
    p.roundRect(x, y, w, h, r)
    p.fill()
  }
  function circle(x, y, r, c) {
    p.fillStyle = c
    p.beginPath()
    p.arc(x, y, r, 0, Math.PI * 2)
    p.fill()
  }
  function print(t, x, y, size, c = ink, weight = 750, space = -0.04, align = 'left', face = 'ui') {
    p.textAlign = align
    p.font = weight + ' ' + size + 'px ' + face + ', sans-serif'
    p.letterSpacing = space * size + 'px'
    p.fillStyle = c
    p.fillText(t, x, y)
  }
  const image = new Image()
  image.src = 'data:image/jpeg;base64,' + img
  await image.decode()
  rect(0, 0, 1080, 1350, ink)
  rect(22, 22, 1036, 1306, paper, 38)
  rect(52, 52, 74, 74, ink, 16)
  p.save()
  p.translate(62, 62)
  p.scale(1.33, 1.33)
  p.fillStyle = lime
  p.fill(new Path2D('M13 2h25L21 17h12L7 39l9-17H2z'))
  p.restore()
  print('테헤란로 심야선', 148, 94, 48, ink, 900)
  print('TEHERAN    NIGHTLINE', 149, 121, 21, muted, 800, 0.151)
  print('Nº ' + String(pass.number).padStart(3, '0'), 1004, 106, 61, ink, 400, 0.02, 'right', 'speed')
  p.save()
  p.beginPath()
  p.roundRect(52, 157, 976, 580, 19)
  p.clip()
  p.drawImage(image, 52, 157, 976, 580)
  p.restore()
  const tone = night ? '#b9d7f4' : lime
  rect(54, 774, 118, 57, ink, 28)
  print('219', 111, 817, 43, lime, 400, 0.03, 'center', 'speed')
  const stops = ['삼성역', '선릉역', '역삼역']
  for (let i = 0; i < 3; i++) {
    const x = 213 + 337 * i
    print(stops[i], x, 820, 46, ink, 880, -0.04)
    if (i === 2) continue
    const start = x + 145
    rect(start, 801, 145, 4, ink)
    circle(start, 803, 11, ink)
    circle(start, 803, 5, tone)
    p.save()
    p.translate(start + 153, 803)
    p.fillStyle = ink
    p.fill(new Path2D('M0 0L-21 -12L-18 0L-21 12Z'))
    p.restore()
  }
  p.setLineDash([14, 13])
  p.beginPath()
  p.moveTo(58, 884)
  p.lineTo(1022, 884)
  p.strokeStyle = '#758084'
  p.lineWidth = 2.5
  p.stroke()
  p.setLineDash([])
  for (const x of [20, 1060]) circle(x, 884, 30, ink)
  rect(58, 930, 205, 51, tone, 7)
  print('DRIVE PASS', 160, 966, 26, ink, 820, 0.076, 'center')
  print(pass.lite ? '저사양 모드' : '기본 모드', 289, 967, 33, muted, 650, -0.02)
  print(pass.car, 55, 1080, 93, ink, 910, -0.055)
  circle(80, 1139, 23, '#9d9f9b')
  circle(80, 1139, 21, pass.hex)
  print(pass.color + '   /   ' + pass.weather, 123, 1153, 40, ink, 750, -0.03)
  rect(57, 1193, 571, 2, '#bec2bd')
  print('QR을 찍고 바로 운전하세요', 58, 1250, 39, ink, 780, -0.037)
  print('3D 웹 게임    ·    키보드와 터치 지원', 58, 1294, 27, muted, 610, -0.02)
  const scale = Math.floor(352 / (modules.length + 8))
  const side = (modules.length + 8) * scale
  const x0 = 1019 - side,
    y0 = 1278 - side
  rect(x0 - 8, y0 - 8, side + 16, side + 16, '#dadcd6', 14)
  rect(x0 - 6, y0 - 6, side + 12, side + 12, '#ffffff', 13)
  for (let y = 0; y < modules.length; y++)
    for (let x = 0; x < modules.length; x++)
      if (modules[y][x] === '1') {
        p.fillStyle = '#101923'
        p.fillRect(x0 + (4 + x) * scale, y0 + (4 + y) * scale, scale, scale)
      }
  const output = art.toDataURL('image/jpeg', 0.845)
  image.src = output
  await image.decode()
  const size = 202
  const scan = document.createElement('canvas')
  scan.height = scan.width = size
  const c = scan.getContext('2d')
  c.imageSmoothingQuality = 'high'
  c.drawImage(image, x0, y0, side, side, 0, 0, size, size)
  const b = c.getImageData(0, 0, size, size).data
  let raw = ''
  for (let i = 0; i < b.length; i += 24000) raw += String.fromCharCode(...b.subarray(i, i + 24000))
  return { jpg: output.split(',')[1], scan: btoa(raw), size }
}
