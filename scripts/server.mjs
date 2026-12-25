import http from 'node:http'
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
    const route = new URL(req.url, 'http://localhost').pathname
    const file = path.resolve(root, '.' + (route === '/' ? '/index.html' : route))
    if (!file.startsWith(root + '/') || !fs.statSync(file).isFile()) throw Error()
    res.setHeader('Content-Type', types[path.extname(file)] || 'application/octet-stream')
    res.setHeader('Cache-Control', 'no-store')
    fs.createReadStream(file).pipe(res)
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
