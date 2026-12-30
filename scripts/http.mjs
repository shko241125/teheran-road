import http from 'node:http'
import { createGzip } from 'node:zlib'
import fs from 'node:fs'
import path from 'node:path'

const types = {
  '.js': 'application/javascript',
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css',
  '.woff2': 'font/woff2',
  '.mp3': 'audio/mpeg',
  '.jpg': 'image/jpeg',
  '.glb': 'model/gltf-binary',
  '.json': 'application/json',
  '.txt': 'text/plain; charset=utf-8',
}
export function createFileServer(dir, mount = '/') {
  const root = path.resolve(dir)
  return http.createServer((req, res) => {
    try {
      const u = new URL(req.url, 'http://localhost')
      if (!u.pathname.startsWith(mount)) throw Error()
      const route = '/' + u.pathname.slice(mount.length)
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
        /^[0-9a-f]{12}$/.test(u.searchParams.get('v')) ||
          /\/stages\/(?:(?:crew-kit|grove-scene|puppy|yellow-coat|field-unit|chunk)-[A-Z0-9]{8}|(?:engine|device|actors)-[a-f0-9]{12})\.js$/.test(
            route
          )
          ? 'public,max-age=3600,immutable'
          : 'no-cache'
      )
      if (req.headers['if-none-match'] === etag) {
        res.writeHead(304)
        res.end()
        return
      }
      const compress =
        /\.(js|html|css|json|txt|glb)$/.test(file) && /\bgzip\b/.test(req.headers['accept-encoding'] || '')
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
}
