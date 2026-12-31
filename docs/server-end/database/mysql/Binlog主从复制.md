---
title: 按文件和位点理解 MySQL 复制
permalink: /server-end/database/mysql/binlog.html
---

# 按文件和位点理解 MySQL 复制

源库提交了订单 14 的付款更新。副本的接收线程拿到了这条变更，客服在副本上仍读到旧值。这两个现象可以同时发生。

```mermaid
sequenceDiagram
  participant S as 源库
  participant R as 副本接收线程
  participant A as 副本应用线程
  S->>R: 传送二进制日志事件
  R->>A: 写入中继日志，等待应用
  Note over R,A: 已接收不等于已提交
  A->>A: 重放事务并提交
```

## 从哪里开始复制

基于位点的复制要记录一对值：二进制日志文件名和文件内位置。副本的初始数据必须与这对坐标对应。若先备份，过了十分钟才读取当前位点，中间提交的事务可能被跳过。

在 MySQL 8.4 的源库用 `SHOW BINARY LOG STATUS` 查看当前坐标，在副本用 `SHOW REPLICA STATUS\G` 查看接收、应用线程状态和最近一次错误。比较位点前先看文件名，不能把两个文件里的偏移直接相减。

::: tip 写完立即读取
用户刚支付后查看结果，可针对这次查询读源库。固定等一秒不能保证副本已经应用完事务。
:::

参考：[基于文件位点的复制](https://dev.mysql.com/doc/refman/8.4/en/replication-howto.html)。
