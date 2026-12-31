---
title: Nuxt.js
permalink: /front-end/front-framework/nuxt.html
---

# Nuxt.js

Nuxt 是基于 Vue 的全栈框架，把路由、数据请求、服务端渲染、打包部署这些重复工作都约定好了。写页面不用手写路由表，文件放到 `pages/` 目录就自动生成路由。

## 创建项目

::: code-tabs#package-manager

@tab pnpm

```bash
pnpm create nuxt@latest nuxt-demo
cd nuxt-demo
pnpm install
pnpm run dev
```

@tab npm

```bash
npm create nuxt@latest nuxt-demo
cd nuxt-demo
npm install
npm run dev
```

:::

跑起来后访问 <http://localhost:3000>。默认端口是 3000，和 Vite 脚手架不一样。

## 目录约定

Nuxt 4 之后默认把应用代码放在 `app/` 目录下：

```text
app/
  pages/          页面，按路径自动生成路由
  components/     组件，自动按需引入
  composables/    组合式函数，自动按需引入
  layouts/        布局
  middleware/     路由中间件
  app.vue         根组件
server/
  api/            服务端接口
nuxt.config.ts    项目配置
```

## 页面与路由

`app/pages/index.vue` 对应 `/`，`app/pages/about.vue` 对应 `/about`，动态路由用方括号，`app/pages/users/[id].vue` 对应 `/users/123`：

```vue
<script setup>
const route = useRoute()
const user = await useFetch(`/api/users/${route.params.id}`)
</script>

<template>
  <div>
    <h1>{{ user.data.value?.name }}</h1>
    <NuxtLink to="/">
      返回首页
    </NuxtLink>
  </div>
</template>
```

`NuxtLink` 相当于加强版的路由链接，会自动预加载目标页面的代码。

## 数据请求

Nuxt 提供 `useFetch` 和 `useAsyncData`，它们在服务端渲染时会先把数据取回来，再和页面一起返回，SEO 友好：

```vue
<script setup>
const { data: posts, pending, error, refresh } = await useFetch('/api/posts', {
  lazy: true,
})
</script>

<template>
  <p v-if="pending">
    加载中...
  </p>
  <p v-else-if="error">
    加载失败：{{ error.message }}
  </p>
  <ul v-else>
    <li v-for="post in posts" :key="post.id">
      {{ post.title }}
    </li>
  </ul>
  <button @click="refresh">
    刷新
  </button>
</template>
```

不要在 `onMounted` 里 `fetch`，那样只会在浏览器端执行，服务端拿不到数据。

## 服务端接口

`server/api/hello.get.ts` 直接就是一个接口，省掉单独起一个后端服务：

```ts
export default defineEventHandler((event) => {
  const { name } = getQuery(event)
  return {
    message: `你好，${name || '访客'}`,
    time: new Date().toISOString(),
  }
})
```

访问 `/api/hello?name=test` 就能拿到 JSON。

## 渲染模式

`nuxt.config.ts` 里可以按路由配置渲染方式：

```ts
export default defineNuxtConfig({
  routeRules: {
    '/': { prerender: true },
    '/admin/**': { ssr: false },
    '/api/**': { cors: true },
  },
})
```

默认是服务端渲染，静态站点可以整体 `prerender`，后台这类不需要 SEO 的页面关掉 `ssr` 走客户端渲染。

## 小结

Nuxt 省事的地方在于约定：目录结构定好，路由、组件导入、数据请求、接口都有了默认实现。上手时先理解「文件即路由」和「`useFetch` 在服务端执行」这两点，其余按官方文档按需查。

> 官方文档：<https://nuxt.com/docs>
