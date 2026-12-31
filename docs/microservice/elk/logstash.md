---
title: Logstash
permalink: /microservice/elk/logstash.html
---

# Logstash

## 先用标准输入把一条日志解析对

如果采集端送来的是整行文本，先不要接真实索引。在独立测试目录中把下面的管道写成 `orders.conf`，用 `bin/logstash -f orders.conf` 启动，直接从终端输入样本。`stdin` 和 `stdout` 让解析结果不依赖 Filebeat 或 Elasticsearch。

```text
input { stdin {} }

filter {
  json {
    source => "message"
    target => "app"
  }
  if "_jsonparsefailure" not in [tags] and [app][time] {
    date {
      match => ["[app][time]", "ISO8601"]
      target => "@timestamp"
    }
  }
}

output { stdout { codec => rubydebug } }
```

等管道就绪，逐行输入下面三条记录：

```text
{"time":"2025-06-01T08:00:00Z","request_id":"r-17","duration_ms":830}
{"time":"yesterday","request_id":"r-18"}
not json
```

| 输入 | 应观察到的结果 |
| --- | --- |
| 第一行 | `[app][duration_ms]` 是数值 830，`@timestamp` 对应日志里的事件时间 |
| 第二行 | JSON 合法，时间格式不符，`tags` 中出现 `_dateparsefailure` |
| 第三行 | 原始 `message` 仍在，`tags` 中出现 `_jsonparsefailure` |

用 `target` 把业务字段放到 `app` 下，可以避免覆盖采集器的同名顶层字段。注意缺少 `time` 的记录会跳过日期过滤器，不会自动打上解析失败标签。接入真实管道后，若上游已经解码 JSON，就不要再把对象当字符串解析。

参考：[JSON 过滤器](https://www.elastic.co/docs/reference/logstash/plugins/plugins-filters-json)、[日期过滤器](https://www.elastic.co/docs/reference/logstash/plugins/plugins-filters-date)。
