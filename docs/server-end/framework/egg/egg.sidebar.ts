export const EggSidebar = [
  {
    text: '使用教程',
    link: '/server-end/framework/egg-tutorial/',
    icon: 'lucide:book-open',
    children: [
      {
        text: '简介',
        link: '/server-end/framework/egg-tutorial/introduce.html',
      },
      {
        text: '快速入门',
        link: '/server-end/framework/egg-tutorial/quick-start.html',
      },
      {
        text: '框架对象',
        link: '/server-end/framework/egg-tutorial/object.html',
      },
      {
        text: '配置和运行环境',
        link: '/server-end/framework/egg-tutorial/setting-running.html',
      },

      {
        text: '控制器',
        link: '/server-end/framework/egg-tutorial/controller.html',
      },
      {
        text: '服务',
        link: '/server-end/framework/egg-tutorial/service.html',
      },
      {
        text: '中间件',
        link: '/server-end/framework/egg-tutorial/middleware.html',
      },
      {
        text: '路由',
        link: '/server-end/framework/egg-tutorial/router.html',
      },
      {
        text: '定时任务',
        link: '/server-end/framework/egg-tutorial/schedule.html',
      },
      {
        text: '框架扩展',
        link: '/server-end/framework/egg-tutorial/extends.html',
      },
      { text: '生命周期', link: '/server-end/framework/egg-tutorial/lifecycle.html' },
      { text: '请求参数', link: '/server-end/framework/egg-tutorial/params.html' },
      { text: 'HTTP 请求', link: '/server-end/framework/egg-tutorial/httpclient.html' },
      { text: 'Cookie', link: '/server-end/framework/egg-tutorial/cookie.html' },
      { text: 'Session', link: '/server-end/framework/egg-tutorial/session.html' },
      { text: '日志', link: '/server-end/framework/egg-tutorial/logger.html' },
      { text: '异常处理', link: '/server-end/framework/egg-tutorial/error-handler.html' },
      { text: '安全防护', link: '/server-end/framework/egg-tutorial/security.html' },
    ],
  },
  {
    text: '插件使用',
    icon: 'lucide:puzzle',
    children: [
      {
        text: 'egg-mysql',
        link: '/server-end/framework/egg-plugin/egg-mysql.html',
      },
      {
        text: 'egg-redis',
        link: '/server-end/framework/egg-plugin/egg-redis.html',
      },
      {
        text: 'egg-validate',
        link: '/server-end/framework/egg-plugin/egg-validate.html',
      },
      {
        text: 'egg-sequelize',
        link: '/server-end/framework/egg-plugin/egg-sequelize.html',
      },
      { text: 'egg-socket.io', link: '/server-end/framework/egg-plugin/egg-socket-io.html' },
      { text: 'egg-view-ejs', link: '/server-end/framework/egg-plugin/egg-view-ejs.html' },
      // {
      //   text: 'egg-sequelize-plus',
      //   link: 'egg-sequelize-plus.md'
      // },
      // {
      //   text: 'egg-grpc-client',
      //   link: 'egg-grpc-client.md'
      // },
      // {
      //   text: 'egg-grpc-server',
      //   link: 'egg-grpc-server.md'
      // }
    ],
  },
  {
    text: '最佳实践',
    icon: 'lucide:wrench',
    children: [
      { text: '文件上传', link: '/server-end/framework/egg-practice/upload-file.html' },
      { text: '图片裁剪', link: '/server-end/framework/egg-practice/image-crop.html' },
      { text: 'JWT 验签', link: '/server-end/framework/egg-practice/jwt.html' },
      { text: '文件摘要校验', link: '/server-end/framework/egg-practice/md5.html' },
    ],
    link: '/server-end/framework/egg-tutorial/best-practices.html',
  },
]
