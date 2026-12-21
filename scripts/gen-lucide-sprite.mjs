import { renderToStaticMarkup } from 'react-dom/server'
import { createElement } from 'react'
import * as icons from 'lucide-react'
import fs from 'node:fs'

const names = [
  // already used by the site
  'Mail', 'Zap', 'ShieldCheck', 'Layers', 'Workflow', 'TestTube2', 'Activity',
  'CreditCard', 'Copy', 'Check', 'Briefcase', 'Terminal', 'Clock', 'Cpu',
  'FileText', 'Globe', 'Monitor', 'Lock', 'ArrowLeft', 'FileSearch',
  'MessageCircle', 'Wrench', 'X',
  // shared with the existing sprite, kept here for the Astro <Icon /> helper
  'ExternalLink', 'CheckCircle2', 'Eye', 'Download', 'ArrowRight', 'ChevronDown',
  // project detail pages
  'ChevronLeft', 'ChevronRight', 'Quote', 'MapPin', 'Calendar', 'Building2',
  'Sparkles', 'Users', 'Play', 'Pause', 'Menu',
  'Layout', 'Tag', 'Smartphone', 'Database', 'Github', 'Code', 'Target',
]

let out = '<svg xmlns="http://www.w3.org/2000/svg"><defs>\n'
for (const name of names) {
  const html = renderToStaticMarkup(createElement(icons[name]))
  const inner = html.replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, '')
  out += `  <symbol id="Lucide${name}" viewBox="0 0 24 24">${inner}</symbol>\n`
}
out += '</defs></svg>\n'
fs.writeFileSync('public/icons-lucide.svg', out)
console.log('wrote public/icons-lucide.svg with', names.length, 'symbols')
