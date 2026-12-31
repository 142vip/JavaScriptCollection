---
title: 用 GTID 判断副本缺哪些事务
permalink: /server-end/database/mysql/gtid.html
---

# 用 GTID 判断副本缺哪些事务

文件名和偏移量描述的是日志位置。GTID 标识的是事务本身，切换复制源时不必把旧源的文件坐标换算到新源上。

## 算一次集合差

假设三个集合中的 `S` 都代表同一个源的 UUID，例子省略了完整标识：

- 源已执行 `S:1-12`。
- 副本已执行 `S:1-8:10-11`。
- 缺少的是 `S:9:12`，而不是「最大编号 11 之后的一笔」。

真实环境可以读取 `SELECT @@GLOBAL.gtid_executed;`，把两份集合传给 `GTID_SUBTRACT(源集合, 副本集合)`。注意方向；反过来求差，可以检查副本独有的事务。

## 自动定位的边界

使用 GTID 自动定位前，需要满足 GTID 模式和一致性要求，并让复制通道使用 `SOURCE_AUTO_POSITION=1`。自动定位只能请求仍可获取的事务。若缺失的日志已清理，要从保留它们的源补齐，或基于一致备份重新建立副本，不能把缺口标成「已执行」。

[MySQL GTID 复制说明](https://dev.mysql.com/doc/refman/8.4/en/replication-gtids.html)
