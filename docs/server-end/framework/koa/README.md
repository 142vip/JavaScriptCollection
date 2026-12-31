---
title: Koa框架
permalink: /server-end/framework/koa-tutorial/
---

# Koa框架

记录访问日志时，最先执行的中间件怎么知道后面的处理函数会返回什么状态码？在 `await next()` 前后各读一次 `ctx.status`，就能看出执行顺序。

## 在哪一步能看到响应？

```js
const Koa = require('koa')

const app = new Koa()

app.use(async (ctx, next) => {
  console.log('进入', ctx.path, ctx.status)
  await next()
  console.log('返回', ctx.status)
  ctx.set('X-Handler', 'catalog')
})

app.use((ctx) => {
  if (ctx.path === '/books')
    ctx.body = { count: 2 }
})

app.listen(3000)
```

执行 `curl -i http://localhost:3000/books`，终端依次打印 `进入 /books 404`、`返回 200`。初始的 404 还没有发给客户端；下游设置正文后，Koa 把状态改成了 200。客户端还能看到 `X-Handler: catalog`。换成 `/missing`，第二个中间件没有设置正文，两次读到的都是 404。

`await next()` 等的是下游中间件完成，不是客户端接收完响应。这里用的是 Koa 托管的普通响应，所以返回上游后还能设置响应头。若下游抛错，`await` 后的普通语句不会执行；始终要做的清理应放进 `finally`。

## 顺着请求读源码

- [基本介绍](./tutorial/基本介绍.md) 与 [Application](./tutorial/Application对象.md)：从监听端口到注册中间件。
- [Context](./tutorial/Context上下文.md)：区分本次请求的 `ctx.state` 和应用共享的 `app.context`。
- [Request](./tutorial/Request对象.md) 与 [Response](./tutorial/Response对象.md)：对照 `ctx.path` 的来源和 `ctx.body` 对状态码的影响。

[Koa 官方文档：中间件级联](https://koajs.com/#cascading)
