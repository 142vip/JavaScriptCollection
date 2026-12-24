export * from './base/base.sidebar'
export * from './database/mongo/mongo.sidebar'
export * from './database/mysql/mysql.sidebar'
export * from './database/redis/redis.sidebar'
export * from './design-patterns/designPatterns.sidebar'
export * from './framework/egg/egg.sidebar'
export * from './framework/express/express.sidebar'
export * from './framework/koa/koa.sidebar'
export * from './linux/linux.sidebar'
export * from './node-learn/node-learn.sidebar'
export * from './orm/sequelize/sequelizeOrm.sidebar'
export * from './orm/typeorm/typeorm.sidebar'
export * from './typescript/typescript.sidebar'

/**
 * 后端服务-侧边栏
 */
export const ServerEndSidebar = [
  {
    text: '基础知识',
    link: 'base/restful.html',
  },
  {
    text: 'Node.js',
    link: '/server-end/node-learn/npm-package.html',
  },
  {
    text: 'ECMAScript版本',
    prefix: 'es-version',
    children: [
      {
        text: 'ES5-2009',
        link: '/server-end/es-version/es5-2009.html',
      },

      {
        text: 'ES6-2015',
        link: '/server-end/es-version/es6-2015.html',
      },
      {
        text: 'ES7-2016',
        link: '/server-end/es-version/es7-2016.html',
      },
      {
        text: 'ES8-2017',
        link: '/server-end/es-version/es8-2017.html',
      },
      {
        text: 'ES9-2018',
        link: '/server-end/es-version/es9-2018.html',
      },
      {
        text: 'ES10-2019',
        link: '/server-end/es-version/es10-2019.html',
      },
      {
        text: 'ES11-2020',
        link: '/server-end/es-version/es11-2020.html',
      },
      {
        text: 'ES12-2021',
        link: '/server-end/es-version/es12-2021.html',
      },
    ],
  },
  {
    text: 'TypeScript',
    link: 'typescript/quick-start.html',
  },
  {
    text: 'ORM框架',
    // collapsible: true,
    prefix: 'orm',
    children: [
      {
        text: 'Sequelize',
        link: 'sequelize/quick-start.html',
      },
      {
        text: 'TypeOrm',
        link: 'typeorm/quick-start.html',
      },
    ],
  },
  {
    text: '后端框架',
    // collapsible: true,
    prefix: 'framework',
    children: [
      {
        text: 'Express',
        link: 'express-tutorial/quick-start.html',
      },
      {
        text: 'Koa',
        link: 'koa-tutorial/base-introduce.html',
      },
      {
        text: 'Egg.js',
        link: 'egg-tutorial/introduce.html',
      },
      // {
      //   text: 'Nest.js',
      //   link: 'nest-learn.md'
      // },
      // {
      //   text: 'Midway.js',
      //   link: 'midway-learn.md'
      // }
    ],
  },
  {
    text: '数据库',
    // collapsible: true,
    prefix: 'database',
    children: [
      {
        text: 'Redis',
        link: 'redis/base-install.html',
      },
      {
        text: 'MySQL',
        link: 'mysql/base-install.html',
      },
      {
        text: 'MongoDB',
        link: 'mongo/base-install.html',
      },
    ],
  },
  {
    text: '设计模式',
    link: '/server-end/design-patterns',
  },
  {
    text: 'Linux系统',
    link: '/server-end/linux/base-install.html',
  },
  {
    text: '服务部署',
    collapsible: true,
    prefix: 'server-deploy',
    children: [
      {
        text: '基础安装',
        link: '/server-end/server-deploy/install.html',
      },
      {
        text: 'PM2部署',
        link: '/server-end/server-deploy/pm2.html',
      },
      {
        text: 'Docker部署',
        link: '/server-end/server-deploy/docker.html',
      },
      {
        text: '集群部署',
        link: '/server-end/server-deploy/docker-compose.html',
      },
    ],
  },

  {
    text: '建站技能',
    collapsible: true,
    prefix: 'build-website',
    children: [
      {
        text: 'SSL证书配置',
        link: '/server-end/ssl.html',
      },
      {
        text: '镜像托管',
        link: '/server-end/store-image.html',
      },
      {
        text: '二级域名',
        link: '/server-end/domain.html',
      },
      {
        text: '反向代理',
        link: '/server-end/nginx-proxy.html',
      },
      {
        text: '配置gzip',
        link: '/server-end/nginx-gzip.html',
      },
    ],
  },
]
