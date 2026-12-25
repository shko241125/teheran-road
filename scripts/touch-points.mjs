export async function keyPoint(page, selector, id = 1, dx = 0, dy = 0) {
  const r = await page.locator(selector).boundingBox()
  if (!r || !r.width || !r.height) throw Error('No hit area for ' + selector)
  return { x: r.x + (r.width * (1 + dx)) / 2, y: r.y + (r.height * (1 - dy)) / 2, id }
}
export const padPoint = (p, x, y, id = 0) => keyPoint(p, '#stick', id, x, y)
export const dispatch = (cdp, type, ...touchPoints) =>
  cdp.send('Input.dispatchTouchEvent', { type, touchPoints })
