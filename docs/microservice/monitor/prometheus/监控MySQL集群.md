---
title: 监控MySQL集群
permalink: /microservice/monitor/prometheus/mysql.html
---

# 监控MySQL集群

## 主库能访问，为什么副本读到旧数据

下面只讨论 MySQL 异步复制，不适用于用成员仲裁判断健康的 Group Replication。假设主库和副本各部署一个 [mysqld_exporter](https://github.com/prometheus/mysqld_exporter)，分别连接本机数据库。用专用监控账号，按采集器授予权限；读取复制状态需要 `REPLICATION CLIENT` 等相应权限。凭据放在受限的客户端配置文件中，不要写入抓取地址。

在 Prometheus 的 `scrape_configs` 中加入两个 Exporter，地址对应具体实例，不能都指向同一个负载均衡入口：

```yaml
- job_name: mysql
  static_configs:
    - targets: ['db-a.example.com:9104', 'db-b.example.com:9104']
      labels:
        cluster: demo
```

先对照 `up{job="mysql"}` 和 `mysql_up{job="mysql"}`。前者由 [Prometheus](https://prometheus.io/docs/concepts/jobs_instances/) 记录 HTTP 抓取结果，后者由 [Exporter](https://github.com/prometheus/mysqld_exporter/blob/main/collector/exporter.go) 记录数据库连接检查结果。即使四个值都是 `1`，也还没检查复制线程。

## 以副本的输出选指标

在副本所在机器执行：

```bash
curl -fsS http://127.0.0.1:9104/metrics | grep '^mysql_slave_status_'
```

启用 [slave_status 采集器](https://github.com/prometheus/mysqld_exporter/blob/main/collector/slave_status.go) 后，指标后缀来自实际状态列名。以下以返回 `Replica_*` 列的版本为例，保留 `instance` 和复制通道标签逐条看：

| PromQL | 对照副本状态 |
| --- | --- |
| `mysql_slave_status_replica_io_running{job="mysql"}` | 接收线程是否在运行，检查 `Replica_IO_Running` |
| `mysql_slave_status_replica_sql_running{job="mysql"}` | 应用线程是否在运行，检查 `Replica_SQL_Running` |
| `mysql_slave_status_seconds_behind_source{job="mysql"}` | 复制延迟估计值，单位为秒 |

若原始输出使用 `slave_io_running`、`slave_sql_running` 和 `seconds_behind_master` 后缀，就按对应名称查询。没有上游的主库通常不会返回这些序列。副本缺指标时先核对权限、采集器和复制通道，不能补成零。

在 MySQL 8.4 的副本上用 [SHOW REPLICA STATUS](https://dev.mysql.com/doc/refman/8.4/en/show-replica-status.html) 复核。线程停止时延迟可能是 `NULL`；网络慢时，应用线程追上了本地中继日志，延迟即使为零也不保证已收到源库最新事务。分享结果前去掉主机、账号、UUID 和错误详情。
