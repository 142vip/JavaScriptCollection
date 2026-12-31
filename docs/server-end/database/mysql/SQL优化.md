---
title: 翻页时别丢掉同一秒的订单
permalink: /server-end/database/mysql/sql-optimize.html
---

# 翻页时别丢掉同一秒的订单

[练习数据](/server-end/database/mysql/)里，订单 13 和 12 的创建时间完全相同。把每页大小调为 1，第一页取到 13。如果第二页只筛选「时间早于上一页末项」，就会跳过 12。

## 用排序列组成游标

保存上一页最后一条记录的时间和编号。下一页先找同一时刻编号更小的记录，再往前找更早的记录。

```sql
SELECT id, created_at
FROM orders
WHERE user_id = 7 AND status = 'paid'
  AND (created_at < '2025-04-02 10:00:00'
       OR (created_at = '2025-04-02 10:00:00' AND id < 13))
ORDER BY created_at DESC, id DESC
LIMIT 1;
```

本页应返回 12，把游标中的 13 换成 12，再执行应得到 11。括号不能省，否则 `OR` 的一支可能绕过用户和状态条件。

## 什么时候用偏移量

列表需要直接跳到第 20 页，偏移分页更容易实现；只提供「下一页」时，游标配合[联合索引](/server-end/database/mysql/indexes.html)可以避免每次跳过大量旧记录。用同样的数据对比两条查询的实际扫描行数。游标不是快照，翻页期间若修改排序字段，仍可能漏读或重复。
