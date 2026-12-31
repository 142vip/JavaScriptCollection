---
title: Node-gRPC
permalink: /microservice/node-grpc.html
---

# Node下gRPC的简单使用

## 开源模块

- @142vip/egg-grpc-client： <https://www.npmjs.com/package/@142vip/egg-grpc-client>
- @142vip/egg-grpc-server： <https://www.npmjs.com/package/@142vip/egg-grpc-server>

## 参考资料

- [Node.js 最小调用示例](/microservice/rpc/node-grpc/simple-use.html)：先在本机跑通一次请求，确认服务名和方法名无误。
- [Compose 网络与服务名](https://docs.docker.com/compose/how-tos/networking/)：若把客户端和服务端放进同一 Compose 网络的两个容器，服务端需监听容器可达的地址，如 `0.0.0.0:50051`。假设服务名是 `orders`，客户端连接 `orders:50051`，而不是指向自己的 `127.0.0.1`。
- [gRPC Node.js 基础教程](https://grpc.io/docs/languages/node/basics/)：对照客户端目标和服务端绑定地址。若已经能连接，但返回 `UNIMPLEMENTED`，接着核对两端加载的包名、服务名和方法名。
