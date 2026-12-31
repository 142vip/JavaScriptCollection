---
title: Kibana
permalink: /microservice/elk/kibana.html
---

# Kibana

## 索引能查到，Discover 却显示零条

用 [Elasticsearch 示例](/microservice/elk/elasticsearch.html)中的 `orders-lab` 排查。样本写入的时间是 `2025-06-01T08:00:00Z`。即使刚刚写入，选择“最近 15 分钟”通常也看不到它，因为数据视图按事件时间筛选。

1. 在 Discover 中选择匹配 `orders-lab` 的数据视图。创建视图时指定 `@timestamp` 为时间字段。
2. 将绝对时间范围设为当天 UTC 07:55 至 08:05。如果界面使用 UTC+8，对应的是 15:55 至 16:05。
3. 清掉固定筛选条件，切到 KQL，先查 `app.request_id: "r-17"`。展开命中行，确认字段路径和单位。
4. 把 `app.service`、`app.duration_ms` 加为表格列，再试下面的筛选条件。

```text
app.service: "orders" AND app.duration_ms >= 500
```

只保留样本数据时，应看到一条耗时 830 毫秒的记录。改为 `app.duration_ms > 830`，它就会消失。若要查哪些记录漏了耗时字段，使用 `NOT app.duration_ms: *`；耗时为零仍然算有值。

KQL 只筛选文档。想看最慢的几条，在表格里按耗时降序排列；想比较不同时段的慢请求占比，则需要同时统计慢请求数和总请求数，不能把筛选后的行数直接当作比例。

参考：[Discover 的数据探索流程](https://www.elastic.co/docs/explore-analyze/discover)、[KQL 语法](https://www.elastic.co/docs/reference/query-languages/kql)。
