---
title: RabbitMQ
permalink: /microservice/mq/rabbitmq.html
---

# RabbitMQ

## 生产者收到确认，为什么仓库没收到订单？

假设 `orders` 是一个 direct 交换机，仓库队列 `warehouse` 用 `order.paid` 作为绑定键。生产者把付款事件发给交换机，交换机按路由键精确匹配队列，消费者再从队列取消息。

```mermaid
sequenceDiagram
  participant P as 生产者
  participant B as RabbitMQ
  participant C as 仓库消费者
  P->>B: 发布 order.paid
  B-->>P: 发布确认
  B->>C: 投递消息
  C->>C: 提交出库任务
  C-->>B: 消费确认
```

图中是一种可能的时序。发布确认和消费确认互相独立，不能靠前者推断后者。用一个没有备用交换机的测试环境，开启发布确认，设置 `mandatory=true` 并监听退回消息，可以区分三种结果：

| 实验 | 应观察到什么 |
| --- | --- |
| 暂停消费者，发送 `order.paid` | 发布可获确认，队列中待投递的消息增加 |
| 改发没有绑定的 `order.pay` | 先收到 `basic.return`，随后仍可能收到发布确认 |
| 消费者用手动确认模式接收，确认前断开连接 | 消息重新入队，之后可能再次投递 |

### 出库任务如何避免重复？

消费者可能已提交数据库事务，却在发送 `ack` 前掉线。让每个付款事件带一个稳定的事件编号，在同一事务里记录已处理编号并创建出库任务。重复投递时若该编号已有成功记录，就不再创建任务，再向 RabbitMQ 确认。用两次相同编号的投递验证，数据库里应只有一条任务。

如果实际动作是调用外部仓储接口，本地事务不能覆盖这次调用，还要与对方约定幂等键或按任务编号核对结果。

参考：[交换机的路由规则](https://www.rabbitmq.com/docs/exchanges)、[发布确认与消费确认](https://www.rabbitmq.com/docs/confirms)。
