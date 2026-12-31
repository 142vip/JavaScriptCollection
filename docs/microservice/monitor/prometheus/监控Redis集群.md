---
title: 监控Redis集群
permalink: /microservice/monitor/prometheus/redis.html
---

# 监控Redis集群

## 用一个 Exporter 区分多个 Redis 节点

只抓集群入口，看不出哪一个节点无法连接。下面按 [redis_exporter 的多目标模式](https://github.com/oliver006/redis_exporter#prometheus-configuration-to-scrape-multiple-redis-hosts) 配置。假设 Prometheus 和 Exporter 在同一网络命名空间，Exporter 监听 `127.0.0.1:9121`，以 `--redis.addr=` 禁用默认本机目标。两个地址只是清单片段，实际要列出所有待监控的主节点和副本。

```yaml
scrape_configs:
  - job_name: redis-nodes
    metrics_path: /scrape
    static_configs:
      - targets:
          - redis://cache-a.example.com:6379
          - redis://cache-b.example.com:6379
    relabel_configs:
      - source_labels: [__address__]
        target_label: __param_target
      - source_labels: [__param_target]
        target_label: instance
      - target_label: __address__
        replacement: '127.0.0.1:9121'
```

前两步把原地址分别写进请求参数 `target` 和时间序列标签 `instance`，最后一步才把 HTTP 请求发往 Exporter。如果先覆盖地址，两个节点就可能看起来像同一个目标。认证交给 Exporter 管理，别把密码塞进地址，否则会进入标签和日志。限制谁能访问 `/scrape`。

## 节点连不上，还是集群不可用

| 查询或命令 | 观察对象 | 如何判断 |
| --- | --- | --- |
| `up{job="redis-nodes"}` | [Prometheus 抓取结果](https://prometheus.io/docs/concepts/jobs_instances/) | 两个示例目标应各有一条序列。全部为 0 时先查共用的 Exporter 和抓取超时 |
| `redis_up{job="redis-nodes"}` | [Exporter 对 Redis 的采集结果](https://github.com/oliver006/redis_exporter/blob/master/exporter/exporter.go)，默认命名空间 | 若同一目标 `up=1` 而 `redis_up=0`，从 Exporter 一侧检查地址、认证和 TLS |
| `CLUSTER INFO` | [Redis Cluster 节点的本地视图](https://redis.io/docs/latest/commands/cluster-info/) | 在已授权的集群连接中检查 `cluster_state`、`cluster_slots_fail`，必要时对照多个节点 |

即便两个目标都返回 `1`，也不能证明所有槽位可服务。扩缩容后要重新核对清单：从抓取配置中移除的节点，序列会消失，而不是一直报 `0`。
