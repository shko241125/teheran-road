// These are complete looks for a single actor, not separate pedestrians.
export const looks = {
  tee: '반팔 티 · 레깅스',
  crop_jeans: '크롭티 · 청바지',
  tee_skirt: '반팔 티 · 치마',
  base: '민소매 · 속바지',
}
export const isLook = (value) => typeof value === 'string' && Object.hasOwn(looks, value)
export const isolFiles = ['han_isol', ...Object.keys(looks).map((key) => 'han_isol_' + key)]
