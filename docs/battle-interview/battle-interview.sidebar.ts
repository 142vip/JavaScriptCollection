export const BattleInterviewSidebar = [
  {
    text: '面试题',
    icon: 'lucide:messages-square',
    children: [
      {
        text: '前端',
        icon: 'lucide:layout-template',
        children: [
          {
            text: '前端常考',
            link: '/battle-interview/front-interview.html',
          },
        ],
      },
      {
        text: '后端',
        link: '/battle-interview/end-interview.html',
        icon: 'lucide:server',
        children: [
          {
            text: 'MySQL 面试',
            link: '/battle-interview/mysql.html',
          },
          {
            text: 'Nginx 面试',
            link: '/battle-interview/nginx.html',
          },
          {
            text: 'Node.js 面试',
            link: '/battle-interview/node.html',
          },
        ],
      },
      {
        text: '场景题',
        icon: 'lucide:lightbulb',
        children: [
          {
            text: '接口幂等',
            link: '/battle-interview/interface-idempotent.html',
          },
          {
            text: '乐观锁和悲观锁',
            link: '/battle-interview/lock.html',
          },
        ],
      },
    ],
  },
]
