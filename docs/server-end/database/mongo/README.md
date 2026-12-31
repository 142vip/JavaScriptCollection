---
title: 用 MongoDB 保存阅读清单
permalink: /server-end/database/mongo/
---

# 用 MongoDB 保存阅读清单

一本书可以有很多读者。同一位读者读到哪一页、做了哪些标记，是这位读者自己的状态，不应写在所有人共用的书目上。

## 从三个查询倒推结构

| 页面 | 最常用的查询 | 适合从哪里读 |
| --- | --- | --- |
| 书目详情 | 按书号取标题、作者、简介 | 书目集合 `books` |
| 我的书架 | 按读者查最近更新的进度 | 进度集合 `progress` |
| 继续阅读 | 按读者和书号定位一条记录 | `progress` 的联合唯一索引 |

如果把所有读者塞进单本书的数组，热门书的文档会一直长大。把「一个人读一本书」单独建模，更新进度时只涉及一条记录。

按顺序做一次：[设计文档](/server-end/database/mongo/introduce.html)、[用 mongosh 验证条件更新](/server-end/database/mongo/usage.html)、[从 Node.js 写入](/server-end/database/mongo/node-crud.html)。
