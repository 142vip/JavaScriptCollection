---
title: Node.js使用gRPC
permalink: /microservice/rpc/node-grpc.html
---
# Node.js使用gRPC

## 从契约定位到 Node.js 方法

沿用 [gRPC 里的订单契约](/microservice/grpc.html)。拿到 `orders.proto` 后，先分清三种名称：线上请求发往哪个方法、动态加载后从哪里取构造函数，以及 JavaScript 对象用哪个字段名。

| 要核对的位置 | 这个例子里的值 |
| --- | --- |
| gRPC 方法路径 | `/orders.v1.OrderService/GetOrder` |
| `grpc.loadPackageDefinition` 返回对象中的服务 | `orders.v1.OrderService` |
| 客户端调用 | `client.getOrder({ orderId: 'A17' }, callback)` |
| 服务端读取请求 | `call.request.orderId` |

默认情况下，`@grpc/proto-loader` 会把 `order_id` 转成 `orderId`。如果开启 `keepCase: true`，该端的 JavaScript 对象就要使用 `order_id`。这个选项影响本地字段名，并不修改线上协议。传错名字时，调用可能已经到达服务端，但缺少有效订单号。

## 选一条接入路径

先跑通[本机服务端和客户端](/microservice/rpc/node-grpc/simple-use.html)，再按应用类型接入。几个例子复用同一个 `orders.cjs`，不用让每条路由都加载一次协议文件。

- [Express](/microservice/rpc/node-grpc/express.html)：在错误处理中间件里把 RPC 失败转换成 HTTP 响应。
- [Koa](/microservice/rpc/node-grpc/koa.html)：让外层中间件等到异步查询结束，再记录响应状态。
- [Egg 应用](/microservice/rpc/node-grpc/egg.html)：每个应用进程创建一个客户端，退出时释放。
- [Egg 插件](/microservice/rpc/node-grpc/plugin.html)：多个应用要用同一套接入方式时，把初始化和关闭逻辑移到插件。

::: details 服务端根本没进入处理函数，先查什么？

`UNAVAILABLE` 时先核对目标地址、监听端口和两端的传输凭据；如果服务在容器内，还要检查[容器间寻址](/microservice/node-grpc.html)。`UNIMPLEMENTED` 则先比对完整方法路径和服务端注册的方法，尤其是容易漏掉的 `v1`。若已进入处理函数但订单号为空，再查字段名转换。
:::

参考：[Node.js 动态加载教程](https://grpc.io/docs/languages/node/basics/)、[proto-loader 选项](https://github.com/grpc/grpc-node/tree/master/packages/proto-loader)、[gRPC 状态码](https://grpc.io/docs/guides/status-codes/)。
