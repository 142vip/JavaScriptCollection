import process from 'node:process'
import { OPEN_SOURCE_ADDRESS } from '@142vip/open-source'
import { vipDayjs } from '@142vip/utils'
import { pkg, siteOrigin } from './site'

/** 版权年份随构建时间变化，避免每年手动更新 */
const copyrightYear = vipDayjs.getYear()

/** 闭源站点：协议和账号主页可公开，生产构建不展示仓库部署入口 */
const isProduction = process.env.NODE_ENV === 'production'

const deploySites = [
  {
    previewOnly: true,
    name: 'GitHub Pages',
    href: 'https://142vip.github.io/JavaScriptCollection',
    icon: '<svg viewBox="0 0 16 16" aria-hidden="true"><path fill="currentColor" d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0 0 16 8c0-4.42-3.58-8-8-8z"/></svg>',
  },
  {
    name: 'Code 官网',
    href: siteOrigin,
    icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm7.93 9h-3.02a15.5 15.5 0 0 0-1.35-5.1A8.02 8.02 0 0 1 19.93 11ZM12 4.06c.9 1.2 1.9 3.2 2.33 6.94H9.67C10.1 7.26 11.1 5.26 12 4.06ZM4.07 13h3.02c.17 1.86.62 3.52 1.35 5.1A8.02 8.02 0 0 1 4.07 13Zm3.02-2H4.07a8.02 8.02 0 0 1 4.37-5.1A15.5 15.5 0 0 0 7.09 11ZM12 19.94c-.9-1.2-1.9-3.2-2.33-6.94h4.66c-.43 3.74-1.43 5.74-2.33 6.94Zm2.58-1.84A15.5 15.5 0 0 0 15.91 13h3.02a8.02 8.02 0 0 1-4.35 5.1Z"/></svg>',
  },
  {
    name: 'Netlify 备用',
    href: 'https://js-collection.netlify.app',
    icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2.25 21.75 12 12 21.75 2.25 12 12 2.25Zm0 3.3L5.55 12 12 18.45 18.45 12 12 5.55Z"/></svg>',
  },
]

/** 生产环境只保留可公开的部署入口，避免暴露源码仓库 */
const visibleSites = isProduction ? deploySites.filter(site => !site.previewOnly) : deploySites

/** 页脚 HTML */
export const footerHtmlStr = `
<div class="site-footer-meta">
  <div class="site-footer-links">
    <a href="${OPEN_SOURCE_ADDRESS.BAIDU_STATISTICS_URL}" target="_blank" rel="noopener noreferrer">${OPEN_SOURCE_ADDRESS.BAIDU_STATISTICS_NAME}</a>
    <span class="site-footer-divider" aria-hidden="true">|</span>
    <a href="${OPEN_SOURCE_ADDRESS.BEI_AN_URL}" target="_blank" rel="noopener noreferrer">${OPEN_SOURCE_ADDRESS.BEI_AN_NAME}</a>
  </div>
  <p class="site-footer-copyright">版权所有 © 2015–${copyrightYear} <a href="${OPEN_SOURCE_ADDRESS.HOME_PAGE_GITHUB_MMDAPL}" target="_blank" rel="noopener noreferrer">微信公众号：储凡</a> <span aria-hidden="true">✨</span></p>
</div>
`

/** 版权信息 HTML */
export const copyrightHtmlStr = `
<div class="site-footer-license">
  <strong>GPL-3.0 协议</strong>
  <span class="site-footer-divider" aria-hidden="true">|</span>
  <a href="${OPEN_SOURCE_ADDRESS.HOME_PAGE_GITHUB_VIP}" target="_blank" rel="noopener noreferrer">@142VIP</a>
  <span class="site-footer-divider" aria-hidden="true">|</span>
  <span>版本 ${pkg.version}</span>
</div>
<div class="site-deploy-links">
${visibleSites
  .map(
    site =>
      `  <a class="site-deploy-link" href="${site.href}" target="_blank" rel="noopener noreferrer" aria-label="访问 ${site.name}" title="访问 ${site.name}">${site.icon}<span>${site.name}</span></a>`,
  )
  .join('\n')}
</div>
`
