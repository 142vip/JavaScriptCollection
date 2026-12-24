import { OPEN_SOURCE_ADDRESS } from '@142vip/open-source'
import { pkg } from './site'

/** 版权年份随构建时间变化，避免每年手动更新 */
const copyrightYear = new Date().getFullYear()

/**
 * 站点部署地址
 *
 * `@142vip/open-source` 中 `SITE_DEPLOY_JavaScriptCollection_NETLIFY` 与
 * `SITE_DEPLOY_JavaScriptCollection_VERCEL` 的取值互换了，这里直接写实际域名，
 * 与 `docs/README.md` 中的「在线浏览」保持一致。
 */
const deploySites = [
  {
    name: 'GitHub Pages',
    href: 'https://142vip.github.io/JavaScriptCollection',
    icon: '<svg viewBox="0 0 16 16" aria-hidden="true"><path fill="currentColor" d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0 0 16 8c0-4.42-3.58-8-8-8z"/></svg>',
  },
  {
    name: 'Netlify',
    href: 'https://js-collection.netlify.app',
    icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2.25 21.75 12 12 21.75 2.25 12 12 2.25Zm0 3.3L5.55 12 12 18.45 18.45 12 12 5.55Z"/></svg>',
  },
  {
    name: 'Vercel',
    href: 'https://js-collection.vercel.app',
    icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2 23 21H1L12 2Z"/></svg>',
  },
]

/** 页脚 HTML */
export const footerHtmlStr = `
<div class="site-footer-meta">
  <div class="site-footer-links">
    <a href="${OPEN_SOURCE_ADDRESS.BAIDU_STATISTICS_URL}" target="_blank" rel="noopener noreferrer">${OPEN_SOURCE_ADDRESS.BAIDU_STATISTICS_NAME}</a>
    <span class="site-footer-divider" aria-hidden="true">|</span>
    <a href="${OPEN_SOURCE_ADDRESS.BEI_AN_URL}" target="_blank" rel="noopener noreferrer">${OPEN_SOURCE_ADDRESS.BEI_AN_NAME}</a>
  </div>
  <p class="site-footer-copyright">All Rights Reserved © 2015 - ${copyrightYear} 妍荣姑娘网络工作室</p>
</div>
`

/** 版权信息 HTML */
export const copyrightHtmlStr = `
<div class="site-footer-license">
  <strong>MIT 协议</strong>
  <span class="site-footer-divider" aria-hidden="true">|</span>
  <a href="${OPEN_SOURCE_ADDRESS.HOME_PAGE_GITHUB_VIP}" target="_blank" rel="noopener noreferrer">@142VIP</a>
  <span class="site-footer-divider" aria-hidden="true">|</span>
  <span>Release Version ${pkg.version}</span>
</div>
<div class="site-deploy-links">
${deploySites
  .map(
    site =>
      `  <a class="site-deploy-link" href="${site.href}" target="_blank" rel="noopener noreferrer" aria-label="JavaScriptCollection Deploy In ${site.name}" title="JavaScriptCollection Deploy In ${site.name}">${site.icon}<span>${site.name}</span></a>`,
  )
  .join('\n')}
</div>
`
