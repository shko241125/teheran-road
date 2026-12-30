// Direct Streamable HTTP for this project's public, read-only GCD queries.
// No account, editor configuration or private project data is sent.
import { createHash } from 'node:crypto'
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
const endpoint = 'https://characters.opengame.io/mcp'
export async function queryGCD(name, args) {
  if (
    !['search_characters', 'get_character', 'list_animations', 'get_animation', 'list_types'].includes(name)
  )
    throw Error('Use a public GCD lookup')
  let session,
    num = 0
  async function send(method, params, notification = false) {
    const headers = {
      'Content-Type': 'application/json',
      Accept: 'application/json, text/event-stream',
      'MCP-Protocol-Version': '2025-03-26',
    }
    if (session) headers['Mcp-Session-Id'] = session
    const r = await fetch(endpoint, {
      method: 'POST',
      headers,
      body: JSON.stringify({ jsonrpc: '2.0', ...(notification ? {} : { id: ++num }), method, params }),
      signal: AbortSignal.timeout(20000),
    })
    session = r.headers.get('mcp-session-id') || session
    let s = await r.text()
    if (!r.ok) throw Error('GCD HTTP ' + r.status)
    if (notification) return
    if (r.headers.get('content-type')?.includes('text/event-stream'))
      s = s
        .split('\n')
        .find((t) => t.startsWith('data:'))
        .slice(5)
    const result = JSON.parse(s)
    if (result.error || result.result?.isError) throw Error('GCD failed: ' + method)
    return result.result
  }
  await send('initialize', {
    protocolVersion: '2025-03-26',
    capabilities: {},
    clientInfo: { name: 'nightline-asset-review', version: '1.0' },
  })
  await send('notifications/initialized', {}, true)
  const result = await send('tools/call', { name, arguments: args })
  return result.structuredContent || JSON.parse(result.content[0].text)
}

// The raw asset is private build input only. Publish the finished game,
// never the downloaded GLB, or a library of presets.
export async function guardianAsset() {
  const file = '.tools/gcd/layla.glb'
  const cached = existsSync(file)
  let bytes
  if (cached) bytes = readFileSync(file)
  else {
    const { model } = await queryGCD('get_character', { id: 'layla-salameh', include_image: false })
    const url = new URL(model.glb)
    if (url.origin !== 'https://characters.opengame.io' || !url.pathname.startsWith('/p/layla-salameh.'))
      throw Error('Unexpected GCD asset')
    const result = await fetch(url, { redirect: 'error', signal: AbortSignal.timeout(90000) })
    if (!result.ok) throw Error('GCD model HTTP ' + result.status)
    bytes = Buffer.from(await result.arrayBuffer())
  }
  if (
    createHash('sha256').update(bytes).digest('hex') !==
    'df68e8a8fed8c43a1a835b78e7e2b300a26d09ae379213ada5f2440a7dda1b00'
  )
    throw Error('GCD model changed. Review mesh, rig and license before updating.')
  if (!cached) {
    mkdirSync('.tools/gcd', { recursive: true })
    writeFileSync(file, bytes)
  }
  return bytes
}
if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const [name, params] = process.argv.slice(2)
  if (name === 'guardian') console.log('Layla ready for Nightline', (await guardianAsset()).length)
  else console.log(JSON.stringify(await queryGCD(name, JSON.parse(params || '{}')), null, 2))
}
