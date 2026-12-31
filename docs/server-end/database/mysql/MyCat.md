---
title: Mycat 分片：先算一条查询要去几个库
permalink: /server-end/database/mysql/mycat.html
---

# Mycat 分片：先算一条查询要去几个库

假设订单表按用户编号分到四个库，练习规则是 `user_id % 4`。用户 7 和 11 的余数都是 3，查询这两个人的订单只涉及一个分片。换成 7 和 8，就要访问分片 3 和 0。

## 分片键改变了查询成本

```sql
SELECT id FROM orders WHERE user_id = 7 AND id = 13;
SELECT id FROM orders WHERE id = 13;
```

第一条带有分片键。第二条若没有额外的路由索引，也不能从订单号推导用户，就可能要访问所有分片。给每个库都建主键索引，能加快库内查找，却不能告诉代理要去哪个库。

::: details 全局取最新 10 条，每个库只取 3 条行不行？
不行。最新的 10 条可能全在同一个库。按相同且确定的排序规则，每个库先取前 10 条，再合并取全局前 10 条，才不会因分配不均漏掉记录。
:::

取模只是便于手算的示例。维护旧项目时要查清版本、逻辑表和实际分片规则，参见 [Mycat Server 项目](https://github.com/MyCATApache/Mycat-Server)。
