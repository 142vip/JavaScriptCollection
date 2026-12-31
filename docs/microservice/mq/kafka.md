---
title: Kafka
permalink: /microservice/mq/kafka.html
---

# Kafka

## 消费积压时，先看哪个分区落后了

订单事件写进 `order-events` 主题，搜索索引和报表各用一个消费组。报表更新及时，不代表搜索也跟得上：Kafka 按消费组、主题和分区分别记录已提交的位置。

在 Kafka 发行包目录里，查询测试集群上的搜索消费组：

```bash
bin/kafka-consumer-groups.sh --bootstrap-server localhost:9092 \
  --describe --group search-indexer
```

假设截取的结果如下：

| PARTITION | CURRENT-OFFSET | LOG-END-OFFSET | LAG |
| --- | ---: | ---: | ---: |
| 0 | 120 | 120 | 0 |
| 1 | 80 | 130 | 50 |
| 2 | 106 | 106 | 0 |

在分区 1，消费组提交的是下次恢复读取的位置 80，日志末端是 130，两者差 50。这个差值以偏移量计，不是延迟秒数，也不能据此断定外部索引恰好少了 50 条记录。

隔一分钟再看一次。若末端从 130 增至 160，而已提交位置仍是 80，去查该分区对应的消费者：是卡在某条数据、批量写入变慢，还是处理完了却没提交？

### 增加消费者一定有用吗？

常规消费组内，一个分区同一时刻只分配给一个成员。三个分区已有三个活跃消费者时，再加第四个也不能分担分区 1。若消息按订单号分区，某个热点订单可能持续压在同一分区。换分区键前，先确认业务是否依赖同一订单的事件顺序。

另一个容易误读的结果是 `LAG = 0`：如果应用先提交位置再异步写索引，写入失败也可能显示零积压。验证业务是否追平，还要抽查末尾事件对应的索引版本。

参考：[Kafka 的分区与事件键](https://kafka.apache.org/41/getting-started/introduction/)、[检查消费组](https://kafka.apache.org/41/operations/basic-kafka-operations/)。
