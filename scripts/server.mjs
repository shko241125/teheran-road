import { networkInterfaces } from 'node:os'
import { createFileServer } from './http.mjs'
const server = createFileServer('dist')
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
