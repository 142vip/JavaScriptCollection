import { OPEN_SOURCE_ADDRESS } from '@142vip/open-source'
import { defineVipNavbarConfig, defineVipSidebarConfig, VIP_ICON_WECHAT_MP } from '@142vip/vuepress'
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
  EsVersionSidebar,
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

// 顶栏标题直达软著首页，子菜单与侧栏共用后续步骤。
const copyrightSteps = [
  { text: '准备材料', icon: 'lucide:files', link: '/copyright/materials.html' },
  { text: '提交与补正', icon: 'lucide:clipboard-check', link: '/copyright/review.html' },
]

// 考试页与顶栏直接共用入口，避免调整栏目时漏改一处。
const exams = [
  { text: '软件设计师（中级）', icon: 'lucide:monitor-cog', link: '/ruan-kao/soft-design.html' },
  { text: '系统架构设计师（高级）', icon: 'lucide:layers', link: '/ruan-kao/architect.html' },
]

export const navbarConfig = defineVipNavbarConfig([
  { text: '首页', icon: 'lucide:house', link: '/', activeMatch: '^/$' },
  { text: '算法', icon: 'lucide:binary', link: '/solo-algorithm/', children: SoloAlgorithmSidebar },
  { text: '面试', icon: 'lucide:messages-square', link: '/battle-interview/' },
  {
    text: '开发',
    icon: 'lucide:code-xml',
    children: [
      { text: '开发技巧', icon: 'lucide:terminal', link: '/develop-skill/' },
      { text: '前端', icon: 'lucide:layout-template', link: '/front-end/' },
      // 设计模式有独立入口，不同时高亮「开发」。
      { text: '后端', icon: 'lucide:server', link: '/server-end/', activeMatch: '^/server-end/(?!design-patterns)' },
      { text: '微服务架构', icon: 'lucide:network', link: '/microservice/' },
    ],
  },
  { text: '设计模式', icon: 'lucide:blocks', link: '/server-end/design-patterns/' },
  { text: 'AI 开发', icon: 'lucide:workflow', link: '/ai-agent/' },
  {
    text: '能力提升',
    icon: 'lucide:graduation-cap',
    children: [
      { text: '软著', icon: 'lucide:copyright', link: '/copyright/', children: copyrightSteps },
      {
        text: '考试',
        icon: 'lucide:clipboard-check',
        link: '/ruan-kao.html',
        children: exams,
      },
      {
        text: '读书',
        icon: 'lucide:book-open',
        children: [
          { text: '技术类', icon: 'lucide:book-marked', link: '/read-books/cs-books/' },
          { text: '文学类', icon: 'lucide:feather', link: '/read-books/not-cs-book/' },
        ],
      },
    ],
  },
  {
    text: '了解更多',
    icon: 'lucide:compass',
    children: [
      { text: '快速开始', icon: 'lucide:zap', link: '/quick-start.html' },
      { text: '学习路线', icon: 'lucide:map', link: '/learning-path/' },
      { text: '常用站点', icon: 'lucide:link', link: `${OPEN_SOURCE_ADDRESS.HOME_PAGE_DOMAIN_VIP}/extra/links` },
      { text: '公众号文章', icon: VIP_ICON_WECHAT_MP, link: `${OPEN_SOURCE_ADDRESS.HOME_PAGE_DOMAIN_VIP}/extra/wechat` },
      { text: '网站动态', icon: 'lucide:radio', link: `${OPEN_SOURCE_ADDRESS.HOME_PAGE_DOMAIN_VIP}/extra/history?target=code` },
    ],
  },
])

// 按公开路径匹配栏目；同一框架的教程、插件和实践共用一份侧栏。
export const sidebarConfig = defineVipSidebarConfig({
  '/learning-path': [
    { text: '学习路线', link: '/learning-path/' },
    { text: '大纲版', link: '/learning-path/outline.html' },
    { text: '站点版', link: '/learning-path/site.html' },
    { text: '公众号版', link: '/learning-path/wechat.html' },
  ],
  '/algorithm': AlgorithmSidebar,
  '/front-end': FrontEndSidebar,
  '/server-end': ServerEndSidebar,
  '/server-end/es-version': EsVersionSidebar,
  '/server-end/framework/egg-tutorial': EggSidebar,
  '/server-end/framework/egg-plugin': EggSidebar,
  '/server-end/framework/egg-practice': EggSidebar,
  '/server-end/framework/nest-': [
    { text: 'NestJS', link: '/server-end/framework/nest-learn.html' },
    { text: '创建项目', link: '/server-end/framework/nest-tutorial/quick-start.html' },
    { text: '模块和依赖注入', link: '/server-end/framework/nest-tutorial/basic-concept.html' },
    { text: '路由参数', link: '/server-end/framework/nest-tutorial/router-params.html' },
    { text: '接口文档', link: '/server-end/framework/nest-tutorial/swagger.html' },
  ],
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
  '/server-end/typeorm/': TypeormSidebar,
  '/server-end/orm/typeorm': TypeormSidebar,
  '/develop-skill': DevelopSkillSidebar,
  '/solo-algorithm': SoloAlgorithmSidebar,
  '/read-books': ReadBooksSidebar,
  '/job-chance': JobChanceSidebar,
  '/microservice': MicroserviceSidebar,
  '/battle-interview': BattleInterviewSidebar,
  '/ai-agent': [
    { text: '学习路线', icon: 'lucide:route', link: '/ai-agent/' },
    { text: '工具调用', icon: 'lucide:wrench', link: '/ai-agent/tools.html' },
    { text: '检索与上下文', icon: 'lucide:search', link: '/ai-agent/retrieval.html' },
    { text: '接入 MCP', icon: 'lucide:plug', link: '/ai-agent/mcp.html' },
    { text: '评测与上线', icon: 'lucide:list-checks', link: '/ai-agent/evaluation.html' },
  ],
  '/copyright': [
    { text: '权利归属', icon: 'lucide:copyright', link: '/copyright/' },
    ...copyrightSteps,
  ],
  '/ruan-kao.html': exams,
  '/ruan-kao/soft-design': SoftDesignSidebar,
  '/ruan-kao/architect': ArchitectSidebar,
})
