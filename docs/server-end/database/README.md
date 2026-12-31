---
title: 数据库
permalink: /server-end/database/
---

# 数据库

```mindmap
root(数据库)
    (MySQL)
    (MongoDB)
    (Redis)
```

从同一个阅读应用出发，可以按三种问题选入口。它们是三组独立练习，不要求一个项目同时引入三套存储。

| 要回答的问题 | 先试什么 | 观察结果 |
| --- | --- | --- |
| 最近的两笔订单是哪两笔？ | [MySQL 排序和分页](/server-end/database/mysql/) | 创建时间相同的订单有没有被漏掉 |
| 离线进度晚到，阅读位置会倒退吗？ | [MongoDB 条件更新](/server-end/database/mongo/usage.html) | 匹配数量和修改数量为什么不同 |
| 一篇文章多久才能读到新版本？ | [Redis 缓存](/server-end/database/redis/base-introduce.html) | 比较命中、过期和缓存未命中时的请求路径 |
