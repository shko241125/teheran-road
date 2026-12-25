import http from 'node:http'
import { createGzip } from 'node:zlib'
import fs from 'node:fs'
import path from 'node:path'
import { networkInterfaces } from 'node:os'
const root = path.resolve('dist')
const types = {
  '.js': 'application/javascript',
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css',
  '.woff2': 'font/woff2',
  '.mp3': 'audio/mpeg',
  '.jpg': 'image/jpeg',
  '.json': 'application/json',
  '.txt': 'text/plain; charset=utf-8',
}
const server = http.createServer((req, res) => {
  try {
    const u = new URL(req.url, 'http://localhost'),
      route = u.pathname
    const file = path.resolve(root, '.' + route + (route.endsWith('/') ? 'index.html' : ''))
    if (!file.startsWith(root + '/')) throw Error()
    const stat = fs.statSync(file)
    if (!stat.isFile()) throw Error()
    res.setHeader('Content-Type', types[path.extname(file)] || 'application/octet-stream')
    // Keep HTML fresh. A new build changes the query fingerprint of the script.
    const etag = 'W/"' + stat.size + '-' + Math.floor(stat.mtimeMs) + '"'
    res.setHeader('ETag', etag)
    res.setHeader('Vary', 'Accept-Encoding')
    res.setHeader(
      'Cache-Control',
      /^[0-9a-f]{12}$/.test(u.searchParams.get('v')) ? 'public,max-age=3600,immutable' : 'no-cache'
    )
    if (req.headers['if-none-match'] === etag) {
      res.writeHead(304)
      res.end()
      return
    }
    const compress =
      /\.(js|html|css|json|txt)$/.test(file) && /\bgzip\b/.test(req.headers['accept-encoding'] || '')
    if (compress) res.setHeader('Content-Encoding', 'gzip')
    else res.setHeader('Content-Length', stat.size)
    if (req.method === 'HEAD') {
      res.end()
      return
    }
    const stream = fs.createReadStream(file)
    stream.on('error', () => res.destroy())
    if (compress) stream.pipe(createGzip({ level: 5 })).pipe(res)
    else stream.pipe(res)
  } catch {
    res.writeHead(404)
    res.end()
  }
})
const lan = process.argv.includes('--lan')
server.listen(Number(process.env.PORT || (lan ? 4174 : 4173)), lan ? '0.0.0.0' : '127.0.0.1', () => {
  const port = server.address().port
  console.log('이 컴퓨터  http://127.0.0.1:' + port)
  if (lan)
    for (const entry of Object.values(networkInterfaces()).flat()) {
      if (
        !entry.internal &&
        entry.family === 'IPv4' &&
        /^(192\.168\.|10\.|172\.(1[6-9]|2[0-9]|3[01])\.)/.test(entry.address)
      )
        console.log('같은 Wi-Fi  http://' + entry.address + ':' + port)
    }
})
