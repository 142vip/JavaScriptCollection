---
title: gRPC
permalink: /microservice/grpc.html
---

# gRPC

订单服务用 Go 写，网页后端用 Node.js 写。两边都要查订单，订单号该传字符串还是整数？查不到时返回空对象，还是报错？

用 gRPC 做远程过程调用（RPC）时，团队可以把方法名、请求和响应的结构写进同一份 `.proto` 文件。至于订单不存在时返回什么状态码，仍要在接口里约定清楚。

![gRPC 核心架构图](images/grpc-core.png)

## 核心概念

### 服务定义

下面这份接口约定：订单号是字符串，查到订单时返回订单号和状态；查不到时，服务端返回 gRPC 状态码 `NOT_FOUND`。

```protobuf
syntax = "proto3";

package orders.v1;

service OrderService {
  // 订单不存在时返回 NOT_FOUND。
  rpc GetOrder(GetOrderRequest) returns (Order);
  rpc WatchOrder(GetOrderRequest) returns (stream Order);
}

message GetOrderRequest {
  string order_id = 1;
}

message Order {
  string order_id = 1;
  string status = 2;
}
```

`order_id = 1` 中的 `1` 是字段编号，不是订单号。Protobuf 编码时用编号标识字段。给已经上线的消息加字段，要选一个没用过的编号，别把旧编号挪给含义不同的新字段。

### 使用 API

服务端实现 `GetOrder` 和 `WatchOrder`，把它们注册到 gRPC 服务器。客户端通过存根（stub）调用同名方法。存根负责把本地调用转换为网络请求，应用代码负责处理结果和错误。

### 同步与异步

等到调用结束才返回，是同步调用。发起请求后先处理其他工作，等回调通知结果，是异步调用。具体写法取决于语言和客户端库。**异步和流式是两件事**：异步调用照样可以只收到一条响应。

## RPC 生命周期

看 `stream` 写在参数一侧还是返回值一侧，就能读懂一次调用里谁可以连续发消息。以下示例都指正常完成的调用。

### 一元 RPC

`GetOrder` 发一次请求，收一条响应。订单详情页只想知道“现在发货了吗”，用它就够了。

### 服务器流式 RPC

`WatchOrder` 发一次请求，服务端可以依次推送“已付款”“已发货”“已签收”。收到第一条消息只代表有了数据，整次调用是否成功，还要看流结束时的状态。

### 客户端流式 RPC

批量上传扫描记录时，可以定义 `rpc Upload(stream Scan) returns (Summary)`。客户端逐条发送记录，服务端最后返回一份汇总。这里的 `Scan` 和 `Summary` 需要另行定义。

### 双向流式 RPC

把上例改成 `rpc Sync(stream Scan) returns (stream Receipt)`，服务端可以边收记录边发回执。两个方向各自有序，但不要求一问一答。若多条记录并行处理，回执里要带记录编号，不能靠先后顺序猜它对应哪条记录。

## 请求流程

以查询订单为例，客户端先把请求消息序列化，服务端解码后查库，再把结果编码返回。客户端除了读响应，还要检查调用状态。

```mermaid
sequenceDiagram
  participant C as 客户端
  participant S as 订单服务
  C->>S: GetOrder，订单号 A17
  alt 查到订单
    S-->>C: Order，状态为已发货
    S-->>C: OK
  else 订单不存在
    S-->>C: NOT_FOUND
  end
```

如果换成“创建订单”，客户端等了两秒，收到 `DEADLINE_EXCEEDED`，能直接再发一次吗？

服务端可能在第 1.9 秒就写入了订单，只是响应晚到了。此时重新创建可能多出一笔订单。可以让客户端为同一次下单生成一个请求编号，服务端按该编号去重并保存结果。超时后先按编号查结果；需要重试时沿用原编号。

## 使用场景

- 服务之间跨语言调用，双方能共同维护接口定义时，可以用 gRPC 共享消息结构。
- 浏览器直接访问服务时，要核对客户端与网关支持的调用方式。官方 gRPC-Web 客户端支持一元调用；服务器流式调用需要 `grpcwebtext` 模式，不能照搬上面的客户端流或双向流示例。

## 简单比较

序列化和压缩是两道工序。Protobuf 把字段编码成字节，并不保证每条消息都比 JSON 短。举个反例：字段 `int32 x = 1;` 取值为 `-2` 时，字段标记占 1 字节，负数占 10 字节；紧凑的 JSON `{"x":-2}` 用 UTF-8 编码只占 8 字节。这里只比较消息本身，不含传输开销。

如果业务里经常出现绝对值很小的负数，设计新消息时可以考虑 `sint32`。它先用 ZigZag 把 `-2` 映射到 `3`，数值部分只需 1 字节。已有的 `int32` 字段不能直接改成 `sint32`，否则新旧两端会把同一串字节读成不同的数。

## 参考资料

- [gRPC 的调用方式与生命周期](https://grpc.io/docs/what-is-grpc/core-concepts/)
- [gRPC 状态码](https://grpc.io/docs/guides/status-codes/)
- [gRPC-Web 支持的流式调用](https://github.com/grpc/grpc-web#streaming-support)
- [Protobuf 编码示例](https://protobuf.dev/programming-guides/encoding/)
