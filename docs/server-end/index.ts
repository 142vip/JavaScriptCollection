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
 * ECMAScript 版本专属侧边栏：全部版本整合在单页内，仅按版本锚点定位
 */
export const EsVersionSidebar = [
  { text: '版本概览', link: '/server-end/es-version/' },
  { text: 'ES5 · 2009', link: '/server-end/es-version/#ecmascript-2009-es5' },
  { text: 'ES6 · 2015', link: '/server-end/es-version/#ecmascript-2015-es6' },
  { text: 'ES7 · 2016', link: '/server-end/es-version/#ecmascript-2016-es7' },
  { text: 'ES8 · 2017', link: '/server-end/es-version/#ecmascript-2017-es8' },
  { text: 'ES9 · 2018', link: '/server-end/es-version/#ecmascript-2018-es9' },
  { text: 'ES10 · 2019', link: '/server-end/es-version/#ecmascript-2019-es10' },
  { text: 'ES11 · 2020', link: '/server-end/es-version/#ecmascript-2020-es11' },
  { text: 'ES12 · 2021', link: '/server-end/es-version/#ecmascript-2021-es12' },
  { text: 'ES13 · 2022', link: '/server-end/es-version/#ecmascript-2022-es13' },
  { text: 'ES14 · 2023', link: '/server-end/es-version/#ecmascript-2023-es14' },
  { text: 'ES15 · 2024', link: '/server-end/es-version/#ecmascript-2024-es15' },
  { text: 'ES16 · 2025', link: '/server-end/es-version/#ecmascript-2025-es16' },
  { text: 'ES17 · 2026', link: '/server-end/es-version/#ecmascript-2026-es17' },
]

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
    text: 'ECMAScript 版本',
    link: '/server-end/es-version/',
  },
  {
    text: 'TypeScript',
    link: '/server-end/typescript/',
  },
  {
    text: 'ORM 框架',
    // collapsible: true,
    prefix: 'orm',
    children: [
      {
        text: 'Sequelize',
        link: 'sequelize/quick-start.html',
      },
      {
        text: 'TypeORM',
        link: '/server-end/typeorm/',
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
        link: '/server-end/framework/egg-tutorial/',
      },
      { text: 'NestJS', link: '/server-end/framework/nest-learn.html' },
      { text: 'Midway', link: '/server-end/framework/midway/' },
    ],
  },
  {
    text: '数据库',
    // collapsible: true,
    children: [
      {
        text: 'Redis',
        link: '/server-end/database/redis/',
      },
      {
        text: 'MySQL',
        link: '/server-end/database/mysql/',
      },
      {
        text: 'MongoDB',
        link: '/server-end/database/mongo/',
      },
    ],
  },
  {
    text: '设计模式',
    link: '/server-end/design-patterns/',
  },
  {
    text: 'Linux 系统',
    link: '/server-end/linux/base-install.html',
  },
  {
    text: '服务部署',
    children: [
      {
        text: '基础安装',
        link: '/server-end/server-deploy/install.html',
      },
      {
        text: 'PM2 部署',
        link: '/server-end/server-deploy/pm2.html',
      },
      {
        text: 'Docker 部署',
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
    children: [
      {
        text: 'SSL 证书配置',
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
        text: '配置 gzip',
        link: '/server-end/nginx-gzip.html',
      },
    ],
  },
]
