---
title: gRPC在Egg.js下的应用
permalink: /microservice/rpc/node-grpc/egg.html
---

# gRPC在Egg.js下的应用

## 把订单客户端放在应用进程里

一个 Egg 应用有多个 Worker。客户端放在 `app` 上，每个 Worker 都有自己的实例；订单号来自 `ctx`，只属于当前请求。把订单号也存到 `app` 上，并发请求就可能读到彼此的值。

以下以 Egg 3 的 CommonJS 项目为例。把[基础示例](/microservice/rpc/node-grpc/simple-use.html)里的 `orders.cjs` 和 `orders.proto` 放在项目根目录的 `lib/` 下，订单服务单独运行。

### app.js：创建和回收

```js
const { createOrders } = require('./lib/orders.cjs')

module.exports = class AppBootHook {
  constructor(app) {
    this.app = app
  }

  async didLoad() {
    this.app.orders = createOrders('127.0.0.1:50051')
  }

  async beforeClose() {
    this.app.orders.close()
  }
}
```

客户端创建成功不代表远端已经就绪。不要把上游暂时不可用解释为订单不存在，也不要在处理完一次请求后调用共享客户端的 `close()`。

### app/router.js：读取请求参数

```js
const { status } = require('@grpc/grpc-js')

module.exports = (app) => {
  app.router.get('/orders/:id', async (ctx) => {
    try {
      ctx.body = await ctx.app.orders.find(ctx.params.id)
    }
    catch (error) {
      if (error.code === status.NOT_FOUND)
        ctx.throw(404, '订单不存在')
      if (error.code === status.UNAVAILABLE)
        ctx.throw(503, '订单服务不可用')
      if (error.code === status.DEADLINE_EXCEEDED)
        ctx.throw(504, '订单查询超时')
      throw error
    }
  })
}
```

验证时用单个 Worker 依次查询 `/orders/A17`、`/orders/B23` 和 `/orders/A17`。应依次得到成功、404、成功。第三次用于确认失败分支没有把公共连接关掉。若希望多个应用共用这段初始化逻辑，可改用[本地插件](/microservice/rpc/node-grpc/plugin.html)，路由不用改。

参考：[Egg 启动与关闭生命周期](https://www.eggjs.org/zh-CN/basics/app-start)、[路由参数](https://www.eggjs.org/zh-CN/basics/router)。
