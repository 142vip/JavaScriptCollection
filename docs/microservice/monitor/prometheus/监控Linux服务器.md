---
title: 监控Linux服务器
permalink: /microservice/monitor/prometheus/linux.html
---

# 监控Linux服务器

## 看懂主机 CPU 曲线

Linux 上的 [Node Exporter](https://prometheus.io/docs/guides/node-exporter/) 读取主机内核统计量。这里假设它和 Prometheus 都直接运行在同一台主机上，监听地址为 `127.0.0.1:9100`，启用了 `cpu` 和 `meminfo` 采集器。如果放进容器，先确认它读取的是宿主机的文件系统和进程信息。

在 Prometheus 的 `scrape_configs` 列表中追加一项：

```yaml
- job_name: node
  scrape_interval: 15s
  static_configs:
    - targets: ['127.0.0.1:9100']
```

配置生效后，先查 `up{job="node"}`。它由 [Prometheus 抓取时生成](https://prometheus.io/docs/concepts/jobs_instances/)，值为 `1` 只能说明这次抓取成功。再到主机上抽查原始样本：

```bash
curl -fsS http://127.0.0.1:9100/metrics | grep '^node_cpu_seconds_total{' | head
```

[CPU 采集器](https://github.com/prometheus/node_exporter/blob/master/collector/cpu_linux.go) 按逻辑 CPU 和运行模式累计秒数。要看每台主机最近 5 分钟的平均非空闲占比，等窗口积累足够样本后查询：

```text
100 * (1 - avg by (job, instance) (
  rate(node_cpu_seconds_total{job="node",mode="idle"}[5m])
))
```

先对每条计数器求 [rate](https://prometheus.io/docs/prometheus/latest/querying/functions/#rate)，再对各核取平均。假设两个核的空闲速率分别为 `0.2` 和 `0.8` 秒/秒，结果应为 `50%`。这个口径把 `iowait` 也算作非空闲；数值高时，单独把模式换成 `iowait` 查看其速率，不能直接归因于应用计算。

## 内存还剩多少余量

```text
100 * node_memory_MemAvailable_bytes{job="node"}
  / node_memory_MemTotal_bytes{job="node"}
```

两个字节数均来自 [meminfo 采集器](https://github.com/prometheus/node_exporter/blob/master/collector/meminfo_linux.go)。结果是**可用**百分比，方向与已用率相反。若内核的 `/proc/meminfo` 没有 `MemAvailable`，查询可能为空，不能按零处理。
