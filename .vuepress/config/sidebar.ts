import { OPEN_SOURCE_ADDRESS } from '@142vip/open-source'
import { defineVipNavbarConfig, defineVipSidebarConfig } from '@142vip/vuepress'
import { AlgorithmSidebar } from '../../docs/algorithm/algorithm.sidebar'
import { BattleInterviewSidebar } from '../../docs/battle-interview/battle-interview.sidebar'
import { DevelopSkillSidebar } from '../../docs/develop-skill/develop-skill.sidebar'
import { FrontEndSidebar } from '../../docs/front-end/front-end.sidebar'
import { JobChanceSidebar } from '../../docs/job-chance/job-chance.sidebar'
import { MicroserviceSidebar } from '../../docs/microservice/microservice.sidebar'
import { ReadBooksSidebar } from '../../docs/read-books/read-books.sidebar'
import { ArchitectSidebar } from '../../docs/ruan-kao/architect/architect.sidebar'
import { SoftDesignSidebar } from '../../docs/ruan-kao/soft-design/soft-design.sidebar'
import {
  BaseSidebar,
  DesignPatternsSidebar,
  EggSidebar,
  ExpressSidebar,
  KoaSidebar,
  LinuxSidebar,
  MongoSidebar,
  MySqlSidebar,
  NodeLearnSidebar,
  RedisSidebar,
  SequelizeOrmSidebar,
  ServerEndSidebar,
  TypeormSidebar,
  TypescriptSidebar,
} from '../../docs/server-end'
import { SoloAlgorithmSidebar } from '../../docs/solo-algorithm/solo-algorithm.sidebar'

/** 顶部导航栏 */
export const navbarConfig = defineVipNavbarConfig([
  { text: '🔥 首页', link: '/' },
  { text: '🧠 SOLO算法', children: SoloAlgorithmSidebar },
  { text: '💡 Battle面试官', link: '/battle-interview/' },
  {
    // 编码开发子菜单过多，导航栏只保留一级模块入口，点击直接进入对应模块首页，具体章节由页面侧边栏承接
    text: '💻 编码开发',
    children: [
      { text: '🛠️ 开发技巧', link: '/develop-skill/' },
      { text: '👩🏻‍💻 前端', link: '/front-end/' },
      { text: '👨🏻‍💻 后端', link: '/server-end/' },
      { text: '🕸️ 微服务架构', link: '/microservice/' },
      { text: '🤖 AI AGENT开发', link: '/ai-agent/' },
    ],
  },
  {
    text: '📖 能力提升',
    children: [
      { text: '® 软著', link: '/copyright/' },
      {
        text: '考试',
        link: '/ruan-kao.html',
        children: [
          { text: '👨🏻‍💻 软件设计师', link: '/ruan-kao/soft-design.html' },
          { text: '💫 系统架构师', link: '/ruan-kao/architect.html' },
        ],
      },
      {
        text: '读书',
        children: [
          { text: '🕸️ 技术类', link: '/read-books/cs-books/' },
          { text: '💫 文学类', link: '/read-books/not-cs-book/' },
        ],
      },
    ],
  },
  {
    text: '👉 了解更多',
    children: [
      { text: '📄 变更记录', link: '/changelog.html' },
      { text: '📣 网站动态', link: `${OPEN_SOURCE_ADDRESS.HOME_PAGE_DOMAIN_VIP}/extra/history?target=code` },
      {
        text: '外链',
        children: [
          { text: '🎉 历史版本', link: `${OPEN_SOURCE_ADDRESS.GITHUB_REPO_JSC}/releases` },
          { text: '🔗 常用站点', link: `${OPEN_SOURCE_ADDRESS.HOME_PAGE_DOMAIN_VIP}/extra/links` },
          { text: '公众号文章', icon: '/assets/icons/wechat.png', link: `${OPEN_SOURCE_ADDRESS.HOME_PAGE_DOMAIN_VIP}/extra/wechat` },
        ],
      },
    ],
  },
])

/**
 * 各模块侧边栏
 * - 路径键与 Hope 路由前缀一致
 * - 各页面链接直接使用 frontmatter `permalink`，由 `@142vip/vuepress` / Hope 原生解析
 */
export const sidebarConfig = defineVipSidebarConfig({
  '/algorithm': AlgorithmSidebar,
  '/front-end': FrontEndSidebar,
  '/server-end': ServerEndSidebar,
  '/server-end/framework/egg-tutorial': EggSidebar,
  '/server-end/framework/koa-tutorial': KoaSidebar,
  '/server-end/framework/express-tutorial': ExpressSidebar,
  '/server-end/database/redis': RedisSidebar,
  '/server-end/database/mysql': MySqlSidebar,
  '/server-end/database/mongo': MongoSidebar,
  '/server-end/linux': LinuxSidebar,
  '/server-end/design-patterns': DesignPatternsSidebar,
  '/server-end/typescript': TypescriptSidebar,
  '/server-end/base': BaseSidebar,
  '/server-end/node-learn': NodeLearnSidebar,
  '/server-end/orm/sequelize': SequelizeOrmSidebar,
  '/server-end/orm/typeorm': TypeormSidebar,
  '/develop-skill': DevelopSkillSidebar,
  '/solo-algorithm': SoloAlgorithmSidebar,
  '/read-books': ReadBooksSidebar,
  '/job-chance': JobChanceSidebar,
  '/microservice': MicroserviceSidebar,
  '/battle-interview': BattleInterviewSidebar,
  '/ai-agent': [
    { text: '🤖 AI AGENT开发', link: '/ai-agent/' },
  ],
  '/copyright': [
    { text: '软件著作权', link: '/copyright/' },
  ],
  '/ruan-kao.html': [
    { text: '👨🏻‍💻 软件设计师（中级）', link: '/ruan-kao/soft-design.html' },
    { text: '🏗️ 系统架构师（高级）', link: '/ruan-kao/architect.html' },
  ],
  // SoftDesignSidebar 已为 permalink；ArchitectSidebar 含 `.md` 需解析
  '/ruan-kao/soft-design': SoftDesignSidebar,
  '/ruan-kao/architect': ArchitectSidebar,
})
