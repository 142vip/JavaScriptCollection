---
title: ELK基础概念与常用架构整理
permalink: /microservice/elk/elk-introduce.html
---

# ELK基础概念与常用架构整理

## 一次慢请求，经过哪几步才能查到？

用户反馈某次查询等了很久，手里只有请求编号 `r-17`。如果网关和订单服务在各自的日志里都记下这个编号，就能把两边的记录找出来。下面是订单服务写入文件的一行 JSON：

```json
{ "time": "2025-06-01T08:00:00Z", "service": "orders", "request_id": "r-17", "duration_ms": 830 }
```

ELK 中，Elasticsearch 负责索引和查询，Logstash 负责接收并转换事件，Kibana 提供检索和分析界面。文件分散在多台主机时，通常还会在主机上放一个 Filebeat。

```mermaid
flowchart LR
  A[应用日志] --> B[Filebeat]
  B -->|原始行| C[Logstash]
  C -->|结构化事件| D[Elasticsearch]
  E[Kibana] -->|查询| D
```

## 什么时候可以省掉 Logstash？

如果各服务已经按约定输出字段，采集端也能完成解码，可以让 Filebeat 直接写入 Elasticsearch。若有的服务输出 JSON，有的输出文本，还得统一时间和耗时单位，可以让 Filebeat 只送原始行，在 Logstash 集中转换。Filebeat 一次只能配置一个输出，选后者时要停用直写输出。

定位漏采时，拿同一个编号逐站核对：

1. [Filebeat](/microservice/elk/filebeat.html) 有没有读到新增的一行？检查文件大小、路径和读取权限。
2. [Logstash](/microservice/elk/logstash.html) 输出中是单独的 `app.request_id` 字段，还是只有一整串 `message`？
3. [Elasticsearch](/microservice/elk/elasticsearch.html) 能否直接按编号查到文档？
4. 文档存在但 [Kibana](/microservice/elk/kibana.html) 看不到时，再看数据视图和时间范围。

两段耗时不能直接相加：网关等待下游的时间已包含在网关总耗时里。要判断哪一段慢，先核对各服务计时的起止位置。

参考：[Filebeat 输出选择](https://www.elastic.co/docs/reference/beats/filebeat/configuring-output)、[把事件交给 Logstash](https://www.elastic.co/docs/reference/beats/filebeat/logstash-output)。
