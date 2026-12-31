---
title: gRPC集成Koa框架
permalink: /microservice/rpc/node-grpc/koa.html
---

# gRPC集成Koa框架

## 为什么已经查到了订单，浏览器却收到 404？

如果中间件只发起回调式 RPC 就返回，Koa 可能先完成响应，之后才轮到回调设置 `ctx.body`。用 [Promise 版订单客户端](/microservice/rpc/node-grpc/simple-use.html)时，路由要等查询，外层中间件也要等路由。

下面的 `koa.cjs` 与 `orders.cjs` 同目录。示例只匹配一条路径，不依赖路由插件。

```js
const { status } = require('@grpc/grpc-js')
const Koa = require('koa')
const { createOrders } = require('./orders.cjs')

const app = new Koa()
const orders = createOrders('127.0.0.1:50051')

app.use(async (ctx, next) => {
  try {
    await next()
  }
  catch (error) {
    if (error.code === status.NOT_FOUND)
      ctx.throw(404, '订单不存在')
    if (error.code === status.DEADLINE_EXCEEDED)
      ctx.throw(504, '订单查询超时')
    if (error.code === status.UNAVAILABLE)
      ctx.throw(503, '订单服务不可用')
    throw error
  }
  console.log(ctx.path, ctx.status)
})

app.use(async (ctx) => {
  const match = /^\/orders\/([A-Z0-9]+)$/.exec(ctx.path)
  if (ctx.method !== 'GET' || !match)
    return

  ctx.body = await orders.find(match[1])
})

const server = app.listen(3001, '127.0.0.1')
server.on('close', () => orders.close())
```

启动订单服务和 `node koa.cjs`。给服务端的成功回调加 100 毫秒延迟，再请求 `http://127.0.0.1:3001/orders/A17`。浏览器仍应收到订单，外层日志显示 `/orders/A17 200`。去掉外层的 `await` 会让状态读取早于查询完成，错误也跳过这层捕获。

再比较两个 404：`/orders/B23` 匹配路由，但订单不存在，`ctx.throw` 会中断执行并返回指定消息；`/orders/` 连路径都没匹配到，保持 Koa 的默认响应。观察服务端有没有收到调用，就能区分两者。

参阅 [Koa 的中间件级联与 ctx.throw](https://koajs.com/)。
