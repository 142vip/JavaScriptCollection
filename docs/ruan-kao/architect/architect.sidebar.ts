export const ArchitectSidebar = [
  {
    text: '综合知识',
    link: '/ruan-kao/architect/comprehensive.html',
  },
  {
    text: '案例分析',
    icon: 'lucide:file-search',
    link: '/ruan-kao/architect/case-analyse.html',
    children: [
      { text: '软件架构设计', link: '/ruan-kao/architect/architect-design.html' },
      { text: '系统开发基础', link: '/ruan-kao/architect/system-develop-base.html' },
      { text: '数据库系统', link: '/ruan-kao/architect/db-system.html' },
      { text: 'Web应用开发', link: '/ruan-kao/architect/app-develop.html' },
      { text: '设计模式', link: '/ruan-kao/architect/design-pattern.html' },
    ],
  },
  {
    text: '论文写作',
    icon: 'lucide:pen-line',
    children: [
      { text: '论文考点', link: '/ruan-kao/architect/essay-points.html' },
      { text: '组织论点', link: '/ruan-kao/architect/essay-arguments.html' },
      { text: '论文结构', link: '/ruan-kao/architect/essay-template.html' },
    ],
    link: '/ruan-kao/architect/essay-writing.html',
  },
]
