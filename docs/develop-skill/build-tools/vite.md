---
title: Vite
permalink: /develop-skill/build-tools/vite.html
---

# Vite

Vite 是新一代前端构建工具，开发环境基于浏览器原生 ES 模块，启动时不做全量打包，修改哪个文件就只编译哪个文件，冷启动和热更新都比 Webpack 快很多；生产环境用 Rollup 打包，输出结果和传统工具一致。

## 创建项目

::: code-tabs#package-manager

@tab pnpm

```bash
pnpm create vite@latest my-app
cd my-app
pnpm install
pnpm run dev
```

@tab npm

```bash
npm create vite@latest my-app
cd my-app
npm install
npm run dev
```

:::

启动后默认端口是 5173。`pnpm run build` 或 `npm run build` 构建生产包，`pnpm run preview` 或 `npm run preview` 本地预览构建结果。

## 配置文件

`vite.config.ts` 里最常用的是插件、别名、代理和构建配置：

```ts
import path from 'node:path'
import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, 'src'),
    },
  },
  server: {
    port: 7100,
    proxy: {
      '/api': {
        target: 'http://127.0.0.1:3000',
        changeOrigin: true,
      },
    },
  },
  build: {
    sourcemap: false,
    chunkSizeWarningLimit: 800,
  },
})
```

## 环境变量

只有以 `VITE_` 开头的变量才会暴露给客户端，放在 `.env`、`.env.development`、`.env.production` 文件里，代码中通过 `import.meta.env` 读取：

```ts
// .env.production
// VITE_API_BASE=https://api.example.com

const apiBase = import.meta.env.VITE_API_BASE || '/api'
console.log(apiBase)
```

不要把密钥写进 `VITE_` 变量，它们会被打包进前端代码，任何人打开浏览器都能看到。

## 静态资源与懒加载

- 放在 `public/` 下的文件原样复制到输出目录，用绝对路径 `/logo.png` 引用
- 放在 `src/assets/` 下的资源经过处理，小图会转成 base64
- 路由组件用动态 `import()` 实现按需加载

```ts
// src/router.js 里的懒加载写法
const routes = [
  {
    path: '/about',
    component: () => import('./views/About.vue'),
  },
]
```

`import()` 里的路径是静态字符串，Vite 能提前分析并单独打包。动态拼接路径会导致所有候选文件都被打包进去。

## 小结

- 开发环境基于原生 ESM，启动快；生产构建基于 Rollup
- 代理、别名走 `vite.config.ts`，环境变量只暴露 `VITE_` 前缀
- 第三方库兼容性有问题时，用官方社区插件或 `optimizeDeps` 处理
- 新项目默认选 Vite；需要兼容旧浏览器时加 `@vitejs/plugin-legacy`

> 官方文档：<https://cn.vite.dev/guide/>
