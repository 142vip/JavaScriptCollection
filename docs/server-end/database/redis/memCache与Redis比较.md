---
title: Memcached 和 Redis 怎么选
permalink: /server-end/database/redis/memcache-vs-redis.html
---

# Memcached 和 Redis 怎么选

先写下缓存失效后怎么恢复。如果能从数据库重新生成一段详情页 HTML，需求只是用键取值、设置有效期，两者都能胜任。若还要对榜单成员加分、按名次取区间，数据结构就会影响实现。

| 问题 | Memcached | Redis |
| --- | --- | --- |
| 如何保存一份页面快照 | 应用编码成字节串 | 可用 String |
| 两个请求同时改同一份缓存 | 客户端可用 CAS 检测写入冲突 | 可选原子命令或带条件的事务 |
| 怎样取积分前十 | 通常在应用或其他存储中计算 | 有序集合可按排名取范围 |
| 重启后如何恢复 | 常按可丢弃缓存设计 | 可配置持久化，也可仅作缓存 |

## 一个迁移陷阱

Memcached 协议中，大于 30 天的过期值会按 Unix 时间戳解释。把 60 天换成秒数直接传进去，可能刚写就过期。Redis 的 `SET ... EX` 接收相对秒数。迁移时要对照客户端是否已经替你转换，不能只比较配置里的数字。

[Memcached 使用说明](https://docs.memcached.org/userguide/)
