import { execFileSync } from 'node:child_process'
import { createSecureServer } from 'node:http2'
import { createFileServer } from './http.mjs'

// For local browser measurements only. The generated key never leaves
// this process and its child. No trust store or browser profile changes.
export function loopbackH2(dir) {
  const pem = execFileSync(
    'openssl',
    [
      'req',
      '-x509',
      '-newkey',
      'ec',
      '-pkeyopt',
      'ec_paramgen_curve:P-256',
      '-nodes',
      '-subj',
      '/CN=localhost',
      '-addext',
      'subjectAltName=IP:127.0.0.1',
      '-keyout',
      '-',
      '-days',
      '1',
    ],
    { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }
  )
  const [request] = createFileServer(dir).listeners('request')
  const server = createSecureServer({ key: pem, cert: pem, allowHTTP1: false }, request)
  const pending = new Set()
  server.on('session', (session) => {
    pending.add(session)
    session.on('close', () => pending.delete(session))
  })
  server.closeAllConnections = () => {
    for (const session of pending) session.destroy()
  }
  return server
}
