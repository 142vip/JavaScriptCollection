---
title: Filebeat
permalink: /microservice/elk/filebeat.html
---

# Filebeat

## 日志文件存在，为什么第一行没发出去？

假设应用按行追加 JSON，Logstash 在同一台测试机的 5044 端口接收 Beats 事件。这里让 Filebeat 原样传递每一行，交给下游拆字段。在 `filebeat.yml` 里使用以下配置，并停用原有的 `output.elasticsearch`：

```yaml
filebeat.inputs:
  - type: filestream
    id: orders-json-lines
    paths:
      - /var/log/orders/*.log

output.logstash:
  hosts: ['127.0.0.1:5044']
```

用实际运行 Filebeat 的账户检查配置和连接：

```bash
filebeat test config -c filebeat.yml
filebeat test output -c filebeat.yml
```

配置通过只说明文件能被解析，输出连通也不能证明采集到了数据。再向匹配路径下的测试日志追加多行带不同请求编号、以换行符结尾的记录，让文件总大小超过 1 KiB，观察接收端的 `message`。

::: details 只有几十字节的测试文件为什么容易误导？

当前 `filestream` 默认按文件内容生成指纹，默认指纹长度为 1024 字节。小文件可能还在等足够的内容，而旧版本或不同文件识别策略的表现可能不同。先用较大的样本排除这个因素。

每个输入要有唯一且稳定的 `id`。为了重试而随意换 ID，可能使原有读取进度失效，导致已采集的日志再次发送。
:::

参考：[filestream 的文件识别规则](https://www.elastic.co/docs/reference/beats/filebeat/filebeat-input-filestream)、[Filebeat 命令行检查](https://www.elastic.co/docs/reference/beats/filebeat/command-line-options)。
