---
title: MySQL：从一张订单表开始
permalink: /server-end/database/mysql/
---

# MySQL：从一张订单表开始

客服想看「某个用户最近的两笔已付款订单」。先写一条能答对问题的查询，再研究数据变多以后怎么让它跑得快。下面的例子使用 MySQL 8.4 和 InnoDB。

## 准备一组能查出错误的数据

在[本地练习库](/server-end/database/mysql/base-install.html)中执行一次：

```sql
CREATE TABLE orders (
  id BIGINT PRIMARY KEY,
  user_id BIGINT NOT NULL,
  status VARCHAR(16) NOT NULL,
  created_at DATETIME NOT NULL,
  amount_cents INT NOT NULL
) ENGINE = InnoDB;

INSERT INTO orders VALUES
  (11, 7, 'paid',    '2025-04-01 09:00:00', 1200),
  (12, 7, 'paid',    '2025-04-02 10:00:00', 2500),
  (13, 7, 'paid',    '2025-04-02 10:00:00', 3000),
  (14, 7, 'pending', '2025-04-03 08:00:00', 1900),
  (15, 8, 'paid',    '2025-04-04 08:00:00', 3200);
```

订单 12 和 13 的创建时间相同，14 还未付款，15 属于另一个用户。少写一个条件，结果就会不同。

```sql
SELECT id, created_at
FROM orders
WHERE user_id = 7 AND status = 'paid'
ORDER BY created_at DESC, id DESC
LIMIT 2;
```

正确顺序是 13、12。时间相同时按编号降序，翻页才有稳定的分界点。

## 继续实验

- [联合索引](/server-end/database/mysql/indexes.html)：让同一用户、同一状态的订单在索引里相邻。
- [执行计划](/server-end/database/mysql/explain.html)：为什么建了索引，优化器仍可能选全表扫描？
- [游标分页](/server-end/database/mysql/sql-optimize.html)：翻到第二页时，别漏掉同一秒创建的订单。
- [日志和复制](/server-end/database/mysql/log-type.html)：下单成功后，为什么换一台机器查询却看不到？
