import { createServer } from 'node:http'
import { lstat, readFile } from 'node:fs/promises'
import { extname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('../public', import.meta.url))
const types = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.json': 'application/json',
  '.webmanifest': 'application/manifest+json',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.avif': 'image/avif',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
  '.txt': 'text/plain; charset=utf-8'
}

// Check each segment before descending, including on Windows.
export async function assetPath(url) {
  const pathname = decodeURIComponent(url.split('?')[0])
  if (!pathname.startsWith('/')) return null
  const parts = pathname === '/' ? ['index.html'] : pathname.slice(1).split('/')
  let file = root
  let info = await lstat(root)
  for (const part of parts) {
    if (!info.isDirectory() || !/^[a-z0-9_-][a-z0-9_.-]*$/i.test(part)) return null
    file = join(file, part)
    info = await lstat(file)
  }
  return info.isFile() ? file : null
}

async function serve(req, res) {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.writeHead(405, { Allow: 'GET, HEAD' }).end()
    return
  }
  try {
    const file = await assetPath(req.url)
    if (file) {
      const content = await readFile(file)
      res.writeHead(200, {
        'Content-Type': types[extname(file).toLowerCase()] || 'application/octet-stream',
        'Content-Length': content.length,
        'Cache-Control': 'no-store',
        'X-Content-Type-Options': 'nosniff'
      })
      res.end(req.method === 'HEAD' ? undefined : content)
      return
    }
  } catch (err) {
    if (err instanceof URIError) return res.writeHead(400).end('Invalid URL')
    if (err.code !== 'ENOENT') {
      console.error(err)
      return res.writeHead(500).end('Unable to read asset')
    }
  }
  res.writeHead(404).end('Not found')
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  createServer(serve).listen(4173, '127.0.0.1', () => {
    console.log('FreshBite is ready at http://127.0.0.1:4173')
  })
}
