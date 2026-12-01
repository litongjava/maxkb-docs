import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { createMarkdownRenderer, defineConfig } from 'vitepress'
import sidebarSource from './config/sidebar-zh.json'

const root = fileURLToPath(new URL('../', import.meta.url))
// 部、章手写；篇取 H1，节取 VitePress 本身解析的 ##/### 标题和锚点。
// 与正文共用解析器，避免重复标题、代码标题、标点或显式锚点的规则漂移。
const markdown = await createMarkdownRenderer(root, { headers: { level: [2, 3] } })
const sections = (headers: any[], link: string): any[] => headers.map(header => ({
  text: header.title, link: `${link}#${header.slug}`,
  ...(header.children?.length ? { collapsed: false, items: sections(header.children, link) } : {})
}))
const sidebar = (entries: any[]): any[] => entries.map(entry => {
  if (typeof entry !== 'string') return { text: entry.text, collapsed: false, items: sidebar(entry.children) }
  const source = readFileSync(resolve(root, entry), 'utf8')
  const env: any = {}
  markdown.render(source, env)
  if (!env.title) throw new Error(`Missing H1: ${entry}`)
  const link = '/' + entry.replace(/\.md$/, '.html')
  const items = sections(env.headers || [], link)
  return { text: env.title, link, ...(items.length ? { collapsed: false, items } : {}) }
})

export default defineConfig({
  lang: 'zh-CN', title: 'MossKB 文档', description: 'Java MossKB 操作指南、工作流及功能验收记录',
  base: '/', lastUpdated: true, sitemap: { hostname: 'https://docs.mosskb.cn' },
  themeConfig: {
    nav: [{ text: '首页', link: '/' }, { text: '入门', link: '/zh/01_introduction/readme' },
      { text: '工作流', link: '/zh/02_workflow/readme' }, { text: '参考', link: '/zh/03_reference/readme' }],
    sidebar: sidebar(sidebarSource), outline: { level: [2, 3], label: '本页目录' },
    docFooter: { prev: '上一页', next: '下一页' }, lastUpdatedText: '最后更新',
    sidebarMenuLabel: '目录', returnToTopLabel: '回到顶部', search: { provider: 'local' }
  }
})
