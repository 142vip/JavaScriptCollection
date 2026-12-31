import type { VipVuepressUserConfig } from '@142vip/vuepress'
import { OPEN_SOURCE_AUTHOR } from '@142vip/open-source'
import { siteBase, siteLogo } from './site'

/** JavaScript / 全栈开发相关 SEO 关键词 */
const siteKeywords = [
  'JavaScript',
  'Node.js',
  'TypeScript',
  '前端开发',
  '后端开发',
  '算法',
  'AI Agent',
  'Vue',
  'Express',
  'Koa',
  '微服务',
  'Docker',
].join(', ')

/** 每篇文章的摘要、规范地址和分享卡片交给主题生成，避免首页信息覆盖正文。 */
export const siteHead: NonNullable<VipVuepressUserConfig['head']> = [
  ['meta', { name: 'keywords', content: siteKeywords }],
  ['meta', { name: 'author', content: OPEN_SOURCE_AUTHOR.name }],
  ['meta', { name: 'robots', content: 'max-image-preview:large' }],
  ['link', { rel: 'apple-touch-icon', href: `${siteBase}${siteLogo.slice(1)}` }],
  [
    'script',
    {},
    `var _hmt = _hmt || [];
    (function() {
      var hm = document.createElement("script");
      hm.src = "https://hm.baidu.com/hm.js?613c9d7af9e1c9a7f9eef6a55aa2399d";
      var s = document.getElementsByTagName("script")[0];
      s.parentNode.insertBefore(hm, s);
    })();`,
  ],
]
