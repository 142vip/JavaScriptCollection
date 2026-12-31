import type { SidebarArrayOptions } from '@142vip/vuepress'

export const MySqlSidebar = [
  { text: 'MySQL', link: '/server-end/database/mysql/' },
  { text: '安装与连接', link: '/server-end/database/mysql/base-install.html' },
  {
    text: '查询与索引',
    icon: 'lucide:search',
    children: [
      { text: '联合索引', link: '/server-end/database/mysql/indexes.html' },
      { text: '执行计划', link: '/server-end/database/mysql/explain.html' },
      { text: 'SQL 优化', link: '/server-end/database/mysql/sql-optimize.html' },
    ],
  },
  {
    text: '日志、复制与代理',
    icon: 'lucide:database',
    children: [
      { text: '日志类型', link: '/server-end/database/mysql/log-type.html' },
      { text: '基于位点的复制', link: '/server-end/database/mysql/binlog.html' },
      { text: 'GTID 复制', link: '/server-end/database/mysql/gtid.html' },
      { text: '双向复制', link: '/server-end/database/mysql/master-master.html' },
      { text: 'Atlas', link: '/server-end/database/mysql/atlas.html' },
      { text: 'Mycat', link: '/server-end/database/mysql/mycat.html' },
    ],
  },
] satisfies SidebarArrayOptions
