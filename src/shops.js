import * as T from 'three'
import { hash } from './world.js'
import { streetFronts } from './blocks.js'
const names = [
  ['느린우편', 'LETTER PRESS', '우편'],
  ['노을분식', '떡볶이 • 김밥', '분식'],
  ['달고양이', 'CAT BOOKS', '서점'],
  ['동쪽커피', 'EAST COFFEE ROASTERS', '카페'],
  ['보리세탁소', 'LAUNDRY', '세탁'],
  ['밤기차', '포장마차', '야식'],
  ['소리상회', 'VINYL  •  AUDIO', '소리'],
  ['주황전파사', 'ELECTRIC SERVICE', '수리'],
  ['새롬화원', 'FRESH FLOWERS', '꽃집'],
  ['연두약국', 'PHARMACY +', '약국'],
  ['골목정비', 'AUTO SERVICE', '정비'],
  ['새벽제빵소', 'BREAD STUDIO', '빵집'],
  ['은하조명', 'LIGHTING', '조명'],
  ['물결식당', '제철 한식', '한식'],
  ['두루공방', 'CRAFTS', '공방'],
  ['낮잠미용실', 'HAIR SALON', '미용'],
  ['오후문구', 'DESK SUPPLY', '문구'],
  ['남쪽서점', 'BOOKSHOP', '책방'],
  ['한길의원', 'GANGNAM CLINIC', '의원'],
  ['솜사탕', 'SUGAR CLUB', '과자'],
  ['다홍양복점', 'TAILOR MADE', '양복'],
  ['안경숲', 'EYEWEAR', '안경'],
  ['담벼락국수', '잔치 • 비빔', '국수'],
  ['강변철물', 'HARDWARE', '철물'],
  ['서리냉면', '여름 별미', '냉면'],
  ['별빛카메라', 'STUDIO • PHOTO', '사진'],
  ['천천히', 'COFFEE HOUSE', '커피'],
  ['무지개아케이드', 'OPEN LATE', '게임'],
  ['호박상점', 'GROCERY', '가게'],
  ['연남인쇄', 'PRINT HOUSE', '인쇄'],
  ['오솔길식당', '수제 돈까스', '식당'],
  ['홍시반점', 'CHINESE KITCHEN', '중식'],
  ['제비수선', 'REPAIR', '수선'],
  ['구름빵', 'BAKERS', '제과'],
  ['녹음실', 'SOUND SALON', '음악'],
  ['종이비행기', 'DESIGN OFFICE', '디자인'],
  ['소나무의원', 'MEDICAL', '의원'],
  ['한울주차', 'PARKING', '주차'],
  ['고래초밥', 'SUSHI • TAKE OUT', '초밥'],
  ['한밤마트', '24 HOURS', '마트'],
]
const colors = [
  ['#132340', '#8cf5ff'],
  ['#b22437', '#fff1c9'],
  ['#ffe2a6', '#57292e'],
  ['#24252c', '#ffab6e'],
  ['#e4faf4', '#0a5c8c'],
  ['#661937', '#ffe2a8'],
  ['#273658', '#ff9fb2'],
  ['#f68430', '#20172b'],
  ['#214637', '#cdecbc'],
  ['#ddfff1', '#da3250'],
  ['#262e42', '#f9bf60'],
  ['#815035', '#ffe5ce'],
  ['#3b3c8d', '#c0f3f5'],
  ['#145668', '#fff3db'],
  ['#44324a', '#ffc5b0'],
  ['#883762', '#ffd2ee'],
]
function createAtlas(canvasTexture) {
  return canvasTexture(2048, 2048, (c, w, h) => {
    const family = 'Arial, "Apple SD Gothic Neo", sans-serif'
    for (let i = 0; i < 64; i++) {
      const n = i % 40,
        [title, sub, word] = names[n],
        [bg, fg] = colors[n % 16]
      c.save()
      c.translate((i % 4) * 512, (i >> 2) * 128)
      c.fillStyle = bg
      c.fillRect(0, 0, 512, 128)
      c.fillStyle = fg
      c.strokeStyle = fg
      c.textAlign = 'center'
      if (i < 40) {
        c.font = '900 62px ' + family
        let x = 256
        if (i % 3 === 0) {
          c.fillRect(10, 9, 5, 110)
          c.fillRect(497, 9, 5, 110)
          c.lineWidth = 3
          c.strokeRect(27, 12, 92, 103)
          c.font = '900 65px ' + family
          c.fillText(title.slice(0, 1), 72, 86, 71)
          c.font = '900 53px ' + family
          x = 303
        } else if (i % 3 === 1) {
          c.lineWidth = 3
          c.strokeRect(11, 10, 490, 108)
        }
        c.fillText(title, x, 72, x === 256 ? 452 : 334)
        c.font = '700 23px ' + family
        c.fillText(sub, x, 105, 355)
      } else {
        c.translate(512, 0)
        c.rotate(Math.PI / 2)
        c.lineWidth = 5
        c.strokeRect(7, 8, 114, 496)
        c.font = '900 85px ' + family
        for (let j = 0; j < word.length; j++)
          c.fillText(word[j], 64, 285 + (j - (word.length - 1) / 2) * 139, 94)
        c.fillRect(29, 64, 70, 8)
        c.fillRect(29, 440, 70, 8)
      }
      c.restore()
    }
  })
}
// All street-level labels in one atlas and a single buffered draw per visible city chunk.
export function furnishBlocks(
  { item, bright, chunk, chunks, canvasTexture },
  low = -Infinity,
  high = Infinity,
  material,
  minimumZ = -Infinity
) {
  const mat = material ?? new T.MeshBasicMaterial({ map: createAtlas(canvasTexture) })
  function plane(x, y, z, w, h, nx, nz, index, blade = false) {
    const c = chunk(x, z)
    if (!c.labels) c.labels = { pos: [], uv: [] }
    const data = c.labels
    const l = ((index % 4) * 512 + 5) / 2048,
      r = l + 502 / 2048
    const t = 1 - ((index >> 2) * 128 + 4) / 2048,
      b = t - 120 / 2048
    const uv = !blade
      ? [
          [l, b],
          [r, b],
          [r, t],
          [l, t],
        ]
      : [
          [l, t],
          [l, b],
          [r, b],
          [r, t],
        ]
    for (let k of [0, 1, 2, 0, 2, 3]) {
      const px = ((k === 0 || k === 3 ? -1 : 1) * w) / 2,
        py = ((k >= 2 ? 1 : -1) * h) / 2
      data.pos.push(x + px * nz, y + py, z - px * nx)
      data.uv.push(...uv[k])
    }
  }
  const used = new Set()
  for (const f of streetFronts(low, high)) {
    if (f.z < low || f.z >= high) continue
    const { x, z, id, nx, nz, road, gap } = f
    if (Math.abs(x - 266) < 10 && Math.abs(z - 305) < 9) continue
    const rand = (k) => hash(id * 2.14 + k * 31)
    const a = Math.atan2(nx, nz)

    const bin = Math.floor(x / 8) + Math.floor(z / 8) * 1000
    if (used.has(bin)) continue
    used.add(bin)
    const wide = road >= 9
    const occupied = rand(0) < (wide ? 0.82 : 0.538)
    const width = Math.min(f.width * 0.85, wide ? 12.6 : 8.2)
    const thickness = wide ? 0.257 : 0.174
    const offset = (l, d) => [x + nz * l + nx * d, z - nx * l + nz * d]
    const fixture = (l, y, d, w, h, depth, color, isLit = false) => {
      const [X, Z] = offset(l, d)
      ;(isLit ? bright : item)(X, y, Z, w, h, depth, color, a)
    }
    if (f.use === 3 || f.use === 4) {
      // Shared entrance, mailboxes, small lamp and an entry keypad. No
      // street-facing advertising on homes in the building register.
      const w = f.use === 3 ? 2.86 : 1.79
      fixture(0, 1.31, 0.077, w, 2.62, 0.21, 0x263141)
      fixture(0, 1.35, 0.2, w - 0.25, 2.23, 0.064, 0x405565)
      fixture(0, 1.29, 0.24, 0.056, 2.47, 0.085, 0x78929b)
      fixture(0, 2.78, 0.59, w + 0.71, 0.21, 1.25, 0x323e45)
      fixture(0, 2.65, 0.68, w * 0.74, 0.056, 0.11, 0xffdfad, true)
      fixture(w * 0.5 + 0.21, 1.34, 0.1, 0.22, 0.39, 0.184, 0x1a2530)
      fixture(w * 0.5 + 0.21, 1.42, 0.199, 0.136, 0.072, 0.022, 0x9eeadd, true)
      if (f.use === 3 && f.width > 6) {
        fixture(-2.17, 1.29, 0.175, 0.97, 0.7, 0.34, 0x616875)
        for (const h of [1.1, 1.31, 1.52]) fixture(-2.17, h, 0.36, 0.91, 0.038, 0.04, 0x232935)
      }
    } else if (occupied) {
      let idx = (Math.floor(rand(88) * 40) + (Math.abs(Math.floor(z / 48)) % 3) * 4) % 40
      const height = Math.min(width * 0.225, wide ? 1.95 : 1.28)
      const y = Math.min(f.height - 0.71, 3.97 + height * 0.43)
      fixture(0, y, thickness * 0.5, width + 0.14, height + 0.115, thickness + 0.15, 0x232236)
      plane(x + nx * (thickness + 0.09), y, z + nz * (thickness + 0.09), width, height, nx, nz, idx)
      if (rand(1) < 0.68 && gap > 3.1) {
        const hood = rand(13) > 0.6
        const palette = [0x752638, 0x193847, 0x174e43, 0x9d522b, 0x363576, 0x374159]
        const cloth = palette[Math.floor(rand(2) * palette.length)]
        fixture(0, 3.492, 0.52, width * 0.99, 0.134, 1.075, cloth)
        fixture(0, 3.321, 1.012, width, 0.29, 0.112, cloth)
        fixture(0, 3.229, 1.08, width, 0.038, 0.021, hood ? 0xffcd8e : 0xdcefff, true)
        fixture(0, 3.372, 0.714, width * 0.716, 0.031, 0.1, 0xffe7b3, true)
        for (let s of [-1, 1]) fixture(s * width * 0.431, 3.212, 0.153, 0.102, 0.685, 0.26, 0x2e2631)
      }
      if (rand(3) > 0.505 && f.height > 7) {
        const h = wide ? 3.747 : 2.818
        const y = 3.75 + h * 0.5,
          l = (rand(4) > 0.5 ? 1 : -1) * (width * 0.5 + 0.02)
        const w = wide ? 1.045 : 0.864
        fixture(l, y, w * 0.56 + 0.059, 0.264, h + 0.148, w + 0.098, 0x221f2d)
        for (const s of [-1, 1]) {
          const [px, pz] = offset(l + 0.137 * s, w * 0.56 + 0.06)
          plane(px, y, pz, w, h, nz * s, -nx * s, 40 + (idx % 24), true)
        }
        fixture(l, y, w * 1.06 + 0.119, 0.173, h * 0.97, 0.016, 0xffd4a9, true)
      }
    } else {
      // Vertical drainpipes, dark baseboards and the recessed entrance canopy.
      fixture(
        -f.width * 0.401,
        Math.min(f.height, 8) * 0.5,
        0.112,
        0.11,
        Math.min(f.height, 8),
        0.126,
        0x343142
      )
      fixture(0, 0.189, 0.062, f.width * 0.963, 0.296, 0.122, 0x242436)
      if (rand(11) > 0.62 && gap > 3.5) {
        fixture(0, 3.156, 0.57, width * 0.62, 0.192, 1.364, 0x333348)
        fixture(0, 3.049, 0.673, width * 0.38, 0.042, 0.14, 0xffdaa2, true)
        for (const s of [-1, 1]) fixture(s * width * 0.28, 1.52, 0.764, 0.102, 3.03, 0.107, 0x363236)
      }
    }
    if (rand(17) < 0.38 && f.height > 8 && gap > 3.45) {
      const l = -width * 0.36,
        y = 5.97 + rand(21) * 0.73
      fixture(l, y, 0.33, 1.089, 0.696, 0.55, 0x8e8888)
      fixture(l - 0.12, y, 0.629, 0.672, 0.523, 0.052, 0x272633)
      for (let j = -3; j <= 3; j++) fixture(l - 0.12, y + j * 0.068, 0.666, 0.688, 0.021, 0.047, 0x736e6e)
      fixture(l + 0.47, y - 0.445, 0.17, 0.052, 1.211, 0.086, 0x86766c)
    }
  }
  if (minimumZ !== Infinity) finishShops(chunks, mat, minimumZ)
  return mat
}
export function finishShops(chunks, mat, minimumZ = -Infinity) {
  for (const c of chunks.values()) {
    if (!c.labels || c.z < minimumZ) continue
    const geo = new T.BufferGeometry()
    geo.setAttribute('position', new T.Float32BufferAttribute(c.labels.pos, 3))
    geo.setAttribute('uv', new T.Float32BufferAttribute(c.labels.uv, 2))
    c.group.add(new T.Mesh(geo, mat))
    delete c.labels
  }
}
