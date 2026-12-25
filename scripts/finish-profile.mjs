// Release only a test page's CDP overrides after capturing its last frame.
// A throttled response (e.g. the west district) may still be streaming.
export async function finishProfile(session, page) {
  await session.send('Emulation.setCPUThrottlingRate', { rate: 1 })
  await session.send('Network.emulateNetworkConditions', {
    offline: false,
    latency: 0,
    downloadThroughput: -1,
    uploadThroughput: -1,
  })
  await session.send('Network.disable')
  await session.detach()
  // Retire the renderer before closing the isolated browser context.
  await page.goto('about:blank', { waitUntil: 'load', timeout: 5000 })
}
