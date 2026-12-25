// During fault injection a blocked script can also hold document.fonts.ready.
// Capture the frame the player can see at this point, at the emulated viewport.
export async function loadingShot(page, name, quality = 94) {
  const key = 'PW_TEST_SCREENSHOT_NO_FONTS_READY',
    previous = process.env[key]
  try {
    process.env[key] = '1'
    await page.screenshot({
      path: 'docs/screens/' + name + '.jpg',
      type: 'jpeg',
      quality,
      timeout: 6000,
    })
  } finally {
    if (previous === undefined) delete process.env[key]
    else process.env[key] = previous
  }
}
