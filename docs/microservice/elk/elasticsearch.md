---
title: Elasticsearch
permalink: /microservice/elk/elasticsearch.html
---

# Elasticsearch

## 同时按请求编号和耗时查日志

“编号等于 `r-17`”需要完整匹配，“耗时至少 500 毫秒”需要数值比较。先定字段类型，再写入第一条文档，可以避免采集端偶然传来 `"830ms"`，使整列被当成文本。

在 Kibana 的 Dev Tools Console 中，选择一个尚不存在的测试索引名，依次执行：

```text
PUT orders-lab
{
  "mappings": {
    "properties": {
      "@timestamp": { "type": "date" },
      "app": {
        "properties": {
          "request_id": { "type": "keyword" },
          "service": { "type": "keyword" },
          "duration_ms": { "type": "long" }
        }
      }
    }
  }
}

PUT orders-lab/_doc/1?refresh=wait_for
{
  "@timestamp": "2025-06-01T08:00:00Z",
  "app": { "request_id": "r-17", "service": "orders", "duration_ms": 830 }
}
```

这里用 `refresh=wait_for` 等待写入对搜索可见，方便紧接着验证。查询只关心是否符合条件，不需要按相关度打分：

```text
GET orders-lab/_search
{
  "query": {
    "bool": {
      "filter": [
        { "term": { "app.request_id": "r-17" } },
        { "range": { "app.duration_ms": { "gte": 500 } } }
      ]
    }
  }
}
```

索引里只有这一条数据时，`hits.total.value` 应是 1。把阈值改为 831，命中数就变成 0。如果希望搜索“库存不足”这样的自然语言片段，应另用 `text` 字段做全文检索，不要把日志正文也照搬成请求编号的类型。

参考：[keyword 字段](https://www.elastic.co/docs/reference/elasticsearch/mapping-reference/keyword)、[布尔查询的 filter 条件](https://www.elastic.co/docs/reference/query-languages/query-dsl/query-dsl-bool-query)、[写入与刷新](https://www.elastic.co/docs/api/doc/elasticsearch/operation/operation-index)。
