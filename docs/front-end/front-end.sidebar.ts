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
    icon: 'lucide:component',
    // collapsible: true,
    children: [
      {
        text: 'Vue',
        link: '/front-end/front-framework/vue.html',
      },
      {
        text: 'React',
        link: '/front-end/front-framework/react.html',
      },
      {
        text: 'Nuxt',
        link: '/front-end/front-framework/nuxt.html',
      },
      {
        text: 'VuePress',
        link: '/front-end/vuepress/vuepress-tutorial.html',
      },
    ],
  },
  {
    text: 'jQuery',
    icon: 'lucide:braces',
    link: '/front-end/front-framework/jquery.html',
    children: [
      { text: '选择器', link: '/front-end/front-framework/jquery/selector.html' },
      { text: '筛选', link: '/front-end/front-framework/jquery/filter.html' },
      { text: '基本属性', link: '/front-end/front-framework/jquery/basic-attribute.html' },
      { text: 'CSS 样式', link: '/front-end/front-framework/jquery/css-style.html' },
      { text: '文档处理', link: '/front-end/front-framework/jquery/document.html' },
      { text: '效果', link: '/front-end/front-framework/jquery/effect.html' },
      { text: '事件', link: '/front-end/front-framework/jquery/event.html' },
      { text: '事件对象', link: '/front-end/front-framework/jquery/event-object.html' },
      { text: '回调函数', link: '/front-end/front-framework/jquery/callback.html' },
      { text: '延迟对象', link: '/front-end/front-framework/jquery/deferred.html' },
    ],
  },
  {
    text: 'UI 组件库',
    icon: 'lucide:palette',
    // collapsible: true,
    children: [
      {
        text: 'Vue 组件封装',
        link: '/front-end/ui-framework/vue.html',
      },
      {
        text: 'Ant Design Vue',
        link: '/front-end/ui-framework/ant-design-vue.html',
      },
      {
        text: 'Element UI',
        link: '/front-end/ui-framework/element.html',
      },
      {
        text: 'View UI',
        link: '/front-end/ui-framework/iview-design.html',
      },

      {
        text: 'Vant',
        link: '/front-end/ui-framework/vant-ui.html',
      },
      {
        text: 'Layer UI',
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
    icon: 'lucide:rocket',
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
        text: 'SSR 优化',
        link: '/front-end/server-deploy/ssr-improve.html',
      },
    ],
  },
]
