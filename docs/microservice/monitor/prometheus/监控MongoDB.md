---
title: 监控MongoDB
permalink: /microservice/monitor/prometheus/mongo.html
---

# 监控MongoDB

## 一次抓取两台 MongoDB，为什么只有一个 instance

[Percona MongoDB Exporter](https://github.com/percona/mongodb_exporter#overall-targets-request-endpoint) 支持把多个目标的指标合并到 `/scrapeall`。这个模式下，Prometheus 只请求一次 Exporter，数据库节点却有多个。要区分这两层地址，先看入库前的样本。

假设使用支持 `--split-cluster` 的版本，Exporter 监听本机 `9216`，已通过受保护的配置提供监控凭据。按启用的采集器核对所需权限，不使用业务管理员账号。下面是用于拆分目标的启动参数片段：

```text
--mongodb.uri=mongodb://mongo-a.example.com:27017,mongo-b.example.com:27017
--split-cluster=true
```

```bash
curl -fsS http://127.0.0.1:9216/scrapeall | grep '^mongodb_up'
```

两台都可连接时，预期看到两条 `mongodb_up` 样本，值为 `1`，各自带有数据库地址标签 `instance`。再让同机 Prometheus 抓这个路径：

```yaml
scrape_configs:
  - job_name: mongo
    metrics_path: /scrapeall
    static_configs:
      - targets: ['127.0.0.1:9216']
```

## 核对采集前后的标签

```text
count by (instance, exported_instance) (mongodb_up{job="mongo"})
```

默认 [honor_labels: false](https://prometheus.io/docs/prometheus/latest/configuration/configuration/#scrape_config) 下，Prometheus 用 `instance` 标记抓取目标，并把冲突的原标签改成 `exported_instance`。这个例子应有两组，每组计数为 1。要找连接异常的节点，查 `mongodb_up{job="mongo"} == 0`，而不是看上述计数。若只返回一组，先对照原始输出和实际重标签规则。

[Prometheus 生成的 up](https://prometheus.io/docs/concepts/jobs_instances/) 在这里仅对应一个 HTTP 目标。它不能说明副本集是否有主节点。判断成员状态要另查 [replSetGetStatus](https://www.mongodb.com/docs/manual/reference/command/replSetGetStatus/)；启用 Exporter 的 `--compatible-mode` 时还要避免把新旧两套同义指标相加。
