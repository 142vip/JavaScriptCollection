---
title: gRPC集成express框架
permalink: /microservice/rpc/node-grpc/express.html
---

# gRPC集成express框架

## 在 Express 5 里统一处理查询失败

同样是查不到订单，HTTP 调用方需要的是 404，而不是 gRPC 的数字状态码 5。下面把转换规则留在 HTTP 层，让订单客户端仍然能给其他程序复用。

先运行[本机订单服务](/microservice/rpc/node-grpc/simple-use.html)。在 `orders.cjs` 旁新建 `express.cjs`，使用 Express 5：

```js
const { status } = require('@grpc/grpc-js')
const express = require('express')
const { createOrders } = require('./orders.cjs')

const app = express()
const orders = createOrders('127.0.0.1:50051')
const failures = new Map([
  [status.NOT_FOUND, [404, '订单不存在']],
  [status.UNAVAILABLE, [503, '订单服务不可用']],
  [status.DEADLINE_EXCEEDED, [504, '订单查询超时']],
])

app.get('/orders/:id', async (req, res) => {
  const order = await orders.find(req.params.id)
  res.json(order)
})

app.use((error, req, res, next) => {
  const failure = failures.get(error.code)
  if (!failure || res.headersSent)
    return next(error)

  const [code, message] = failure
  res.status(code).json({ message })
})

const server = app.listen(3000, '127.0.0.1')
server.on('close', () => orders.close())
```

启动 `node express.cjs` 后，分别请求 `curl -i http://127.0.0.1:3000/orders/A17` 和 `curl -i http://127.0.0.1:3000/orders/B23`。前者应得到订单 JSON，后者应得到 404 和“订单不存在”。这张映射表是该查询接口的约定，不是所有 RPC 通用的转换表。

为什么路由里没有 `try/catch`？Express 5 会把异步路由返回的 Promise 拒绝交给错误中间件。若改用原始回调，路由可能已经返回，回调里的错误仍要显式传给 `next(error)`。错误中间件要放在路由后，并保留四个参数。

参考：[Express 错误处理](https://expressjs.com/en/guide/error-handling.html)、[gRPC 错误语义](https://grpc.io/docs/guides/status-codes/)。
