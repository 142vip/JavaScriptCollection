export * from '../battle-interview/battle-interview.sidebar'
export * from '../develop-skill/develop-skill.sidebar'

export const FrontEndSidebar = [
  {
    text: 'HTML',
    link: '/front-end/base-begin/html-correlation.html',
  },
  {
    text: 'CSS',
    link: '/front-end/base-begin/css.html',
  },
  {
    text: 'JavaScript',
    link: '/front-end/base-begin/javascript.html',
  },
  {
    text: '前端框架',
    // collapsible: true,
    prefix: 'front-framework',
    children: [
      {
        text: 'Vue',
        link: '/front-end/front-framework/vue.html',
      },
      {
        text: 'Nuxt',
        link: '/front-end/front-framework/nuxt.html',
      },
      {
        text: 'Vuepress',
        link: 'vuepress',
      },
      {
        text: 'jQuery',
        link: '/front-end/front-framework/jquery.html',
      },
    ],
  },
  {
    text: 'UI框架',
    // collapsible: true,
    prefix: 'ui-framework',
    children: [
      {
        text: 'Ant-Design-Vue',
        link: '/front-end/ui-framework/ant-design-vue.html',
      },
      {
        text: 'Element-UI',
        link: '/front-end/ui-framework/element.html',
      },
      {
        text: 'IView-Design',
        link: '/front-end/ui-framework/iview-design.html',
      },

      {
        text: 'VAnt-UI',
        link: '/front-end/ui-framework/vant-ui.html',
      },
      {
        text: 'Layer-UI',
        link: '/front-end/ui-framework/layer-ui.html',
      },
      {
        text: 'Bootstrap',
        link: '/front-end/ui-framework/bootstrap.html',
      },
    ],
  },
  {
    text: '服务部署',
    prefix: 'server-deploy',
    children: [
      {
        text: '静态文件部署',
        link: '/front-end/server-deploy/static-deploy.html',
      },
      {
        text: '服务端渲染',
        link: '/front-end/server-deploy/ssr.html',
      },
      {
        text: 'SSR优化',
        link: '/front-end/server-deploy/ssr-improve.html',
      },
    ],
  },
]
