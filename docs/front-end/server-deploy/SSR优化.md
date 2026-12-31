---
title: SSR优化
permalink: /front-end/server-deploy/ssr-improve.html
---

# SSR 优化

SSR 上线后常见的问题有三个：首屏 TTFB 慢、hydration 卡顿、服务端 CPU 吃满。优化思路和纯前端不同，服务端渲染耗时和网络传输同样重要。

## 缩短首屏时间

- 数据请求并行化，页面需要的多个接口用 `Promise.all` 一起发，串行等待是最大的时间杀手
- 非首屏模块用动态 `import()` 拆分，减少首屏 JS 体积
- 开启 gzip 或 brotli 压缩，静态资源加 `Cache-Control` 长缓存
- 接口慢的模块用流式渲染（streaming SSR）先输出头部，再逐步补齐内容

```nginx
# 开启 gzip 压缩
gzip on;
gzip_types text/html text/css application/javascript application/json image/svg+xml;
gzip_min_length 1024;
```

## 减少 hydration 卡顿

服务端输出的 HTML 和客户端首次渲染结果必须完全一致，否则 Vue 会报 hydration mismatch 并整块重新渲染：

- 不在模板里直接用 `Date.now()`、`Math.random()`，这类结果在两端不一样
- 组件内访问 `window`、`localStorage` 时放到 `onMounted` 或 `import.meta.client` 判断里
- 时间格式化固定时区，避免服务端和浏览器时区不同导致内容不一致

```js
// 只在客户端读取本地存储
const theme = ref('light')

onMounted(() => {
  const saved = localStorage.getItem('theme')
  if (saved) {
    theme.value = saved
  }
})
```

## 服务端性能

- 同一份渲染结果按 URL 和参数做缓存，配合 Redis 或内存 LRU，内容页收益明显
- 关闭生产环境的 sourcemap 生成，减少构建和启动开销
- 用 PM2 集群模式或容器多副本利用多核 CPU
- 记录渲染耗时和错误日志，慢接口和异常页面优先治理

```js
const cache = new Map()

async function renderWithCache(path, renderFn) {
  if (cache.has(path)) {
    return cache.get(path)
  }
  const html = await renderFn()
  cache.set(path, html)
  return html
}
```

## 小结

- TTFB 主要看数据请求是否并行、服务端渲染逻辑是否过重
- 客户端补丁要和 HTML 一致，`window` 相关逻辑放到 `mounted` 之后
- 缓存 + 多副本 + 日志监控，是 SSR 服务稳定运行的三件套
- 优化前先测出瓶颈在哪一段，不要同时改所有地方
