---
title: 读懂旧系统里的 Atlas
permalink: /server-end/database/mysql/atlas.html
---

# 读懂旧系统里的 Atlas

这里的 Atlas 是 [Qihoo 360 的 MySQL 代理](https://github.com/Qihoo360/Atlas)，不是 MongoDB 的云服务。接手一个已有项目，先画出实际的读写链路，比照搬一份旧安装脚本更有用。

```mermaid
flowchart LR
  C[应用连接池] --> P[Atlas]
  P -->|写入| A[写库]
  P -->|可延迟的查询| B[读库]
  A -.复制.-> B
```

## 如何判断读请求落在哪

在测试环境里，分别直连后端实例和经代理查询 `SELECT @@server_uuid, @@read_only;`，记录返回值。再通过真实业务查询验证路由；代理可能对系统变量查询有特殊处理，不能只凭这一条语句下结论。

迁移前至少覆盖三类请求：事务里的先写后读、连接级临时表、普通列表查询。前两类涉及连接状态，不能仅按 SQL 是否以 `SELECT` 开头来分流。
