---
title: 一次订单更新会留下哪些日志
permalink: /server-end/database/mysql/log-type.html
---

# 一次订单更新会留下哪些日志

支付状态从 `pending` 改为 `paid`，数据库在提交后意外退出。要解释重启后为什么能看到新状态，先把存储引擎、复制和排障的日志分开。

<!-- vip-table fixed-first -->
| 记录 | 回答的问题 | 不要用它替代 |
| --- | --- | --- |
| InnoDB redo | 崩溃后怎样重做需要恢复的页修改？ | 业务审计 |
| InnoDB undo | 事务回滚和一致性读需要哪些旧版本？ | 长期历史归档 |
| binary log | 怎样向副本传递变更、配合备份按时间点恢复？ | 完整备份 |
| relay log | 副本接收了哪些待应用的事件？ | 源库日志 |
| 慢查询日志 | 哪些语句达到配置的记录条件？ | 所有请求的耗时分布 |
| 错误日志 | 启动、停止和运行期间出现过什么异常？ | SQL 执行清单 |

## 先看本机配置

```sql
SELECT @@log_bin, @@binlog_format, @@slow_query_log, @@long_query_time;
```

例如，慢查询日志关闭时，找不到某条语句并不能说明它快。若接到「刚付完款仍显示待支付」的反馈，先核对读写是否落在同一实例，再检查[副本应用进度](/server-end/database/mysql/binlog.html)。

参考：[MySQL Server Logs](https://dev.mysql.com/doc/refman/8.4/en/server-logs.html)。
