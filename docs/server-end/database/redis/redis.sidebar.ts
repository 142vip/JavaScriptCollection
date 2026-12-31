import type { SidebarArrayOptions } from '@142vip/vuepress'

export const RedisSidebar = [
  {
    text: 'Redis',
    link: '/server-end/database/redis/',
    icon: 'lucide:book-open',
    children: [
      { text: '缓存读写', link: '/server-end/database/redis/base-introduce.html' },
      { text: '数据类型', link: '/server-end/database/redis/data-type.html' },
      { text: '与 Memcached 对比', link: '/server-end/database/redis/memcache-vs-redis.html' },
      {
        text: '基础安装',
        link: '/server-end/database/redis/base-install.html',
      },
      {
        text: '使用规范',
        link: '/server-end/database/redis/use-rule.html',
      },
      {
        text: '主从模式',
        link: '/server-end/database/redis/master-slave.html',
      },
      {
        text: '哨兵模式',
        link: '/server-end/database/redis/sentinel.html',
      },
      {
        text: '集群模式',
        link: '/server-end/database/redis/cluster.html',
      },
    ],
  },
] satisfies SidebarArrayOptions
