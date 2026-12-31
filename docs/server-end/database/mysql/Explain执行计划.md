---
title: 用 EXPLAIN 检查查询计划
permalink: /server-end/database/mysql/explain.html
---

# 用 EXPLAIN 检查查询计划

[订单表](/server-end/database/mysql/)只有五行。先看没有联合索引的计划，再按[上一节](/server-end/database/mysql/indexes.html)建索引，重新执行同一条语句。不要只记录耗时，五行数据很难测出有意义的差异。

```sql
EXPLAIN FORMAT=TRADITIONAL
SELECT id, created_at
FROM orders
WHERE user_id = 7 AND status = 'paid'
ORDER BY created_at DESC, id DESC
LIMIT 2;
```

## 从哪几列开始看

| 字段 | 可以回答的问题 | 常见误读 |
| --- | --- | --- |
| `possible_keys` / `key` | 哪些索引可用，实际选了哪个？ | 候选不等于采用 |
| `type` | 用什么方式访问表？ | `index` 可能是全索引扫描 |
| `rows` / `filtered` | 估计检查多少行、其中多少比例能通过条件？ | 都是估计值，不是本次实测 |
| `Extra` | 是否还有排序、覆盖索引等信息？ | `Using filesort` 不一定写磁盘 |

把开头的 `EXPLAIN FORMAT=TRADITIONAL` 换成 `EXPLAIN ANALYZE`，对照各节点的估计行数与实际行数。若某节点执行多次，还要看 `loops`。它**会执行查询**，先在练习库里做。小表全表扫描可能更便宜，不能仅凭 `ALL` 判定索引失效。

[MySQL 执行计划语法](https://dev.mysql.com/doc/refman/8.4/en/explain.html)
