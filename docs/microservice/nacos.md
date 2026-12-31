---
title: Nacos
permalink: /microservice/nacos.html
---

# Nacos

## 配置能读到，为什么发现不了服务？

订单应用能读到库存超时配置，却查不到库存实例。先分开看两次操作：一次按配置名读内容，另一次按服务名找地址。它们可以使用同一个 Nacos 集群，但查的不是同一条记录。

| 操作 | namespaceId | groupName | 最后一个定位字段 |
| --- | --- | --- | --- |
| 读取配置 | `test-a` | `ORDER_GROUP` | `dataId = order.properties` |
| 发现服务 | `test-a` | `TRADE_GROUP` | `serviceName = inventory` |

这里的 `test-a` 假定是命名空间 **ID**。配置分组和服务分组可以不同，但消费者查服务时的分组必须与提供者注册时一致。若把 `ORDER_GROUP` 也传给服务发现，查到的就不是表中这项服务。

### 用一次扩容验证订阅

先让 `inventory` 只注册一个健康实例，在调用方记录订阅到的地址和端口。再注册同名同组、不同端口的第二个健康实例。订阅更新后，在没有额外筛选的情况下，应能看到两个地址。

- 控制台里有两条，订阅结果只有一条：对照命名空间 ID、分组、集群筛选和实例是否启用。
- 订阅结果有两条，请求却总到同一台：检查调用方是否复用了同一条长连接，或只在启动时选择过一次地址。发现新地址和重新分配请求是两个动作。

对照官方的[服务发现模型](https://nacos.io/docs/latest/manual/user/naming/overview/)与[配置模型](https://nacos.io/docs/latest/manual/user/config/overview/)。
