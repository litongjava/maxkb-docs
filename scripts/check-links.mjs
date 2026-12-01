import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs'
import { resolve, join, relative } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(fileURLToPath(new URL('../docs/.vitepress/dist/', import.meta.url)))
const files = dir => readdirSync(dir).flatMap(name => {
  const path = join(dir, name)
  return statSync(path).isDirectory() ? files(path) : [path]
})
const html = new Map(files(root).filter(path => path.endsWith('.html')).map(path => [path, readFileSync(path, 'utf8')]))
const decode = text => text.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'")
const errors = new Set()
let links = 0
for (const [path, source] of html) {
  for (const match of source.matchAll(/\b(?:href|src)="([^"]+)"/g)) {
    const value = decode(match[1])
    if (/^(?:[a-z][a-z\d+.-]*:|\/\/)/i.test(value) || !value) continue
    const url = new URL(value, 'https://docs.mosskb.cn/' + relative(root, path).replaceAll('\\', '/'))
    let target = resolve(root, '.' + decodeURIComponent(url.pathname))
    if (relative(root, target).startsWith('..')) { errors.add(`${path}: outside output: ${value}`); continue }
    if (existsSync(target) && statSync(target).isDirectory()) target = join(target, 'index.html')
    else if (!existsSync(target) && existsSync(target + '.html')) target += '.html'
    if (!existsSync(target)) { errors.add(`${relative(root, path)}: missing ${value}`); continue }
    if (url.hash && html.has(target)) {
      const ids = [...html.get(target).matchAll(/\bid="([^"]+)"/g)].map(m => decode(m[1]))
      if (!ids.includes(decodeURIComponent(url.hash.slice(1)))) errors.add(`${relative(root, path)}: missing anchor ${value}`)
    }
    links++
  }
}
if (errors.size) { console.error([...errors].join('\n')); process.exit(1) }
console.log(`Checked ${html.size} HTML pages and ${links} local page, anchor and asset links.`)
