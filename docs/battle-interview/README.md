---
title: Battle面试官
permalink: /battle-interview/
---
# Battle面试官

```mindmap
root(Battle面试官)
    (面试题)
        (前端)
        (后端)
        (场景题)
```

## 从一道场景题开始

[列表接口为什么慢？](/battle-interview/end-interview.html) 先看四段耗时，找出最值得排查的环节。再换个条件：如果查询很快，页面仍然卡顿，下一步该查什么？

- 前端：从[浏览器与 JavaScript](/battle-interview/front-interview.html)区分网络等待和主线程阻塞。
- 后端：对照 [Node.js](/battle-interview/node.html)、[Nginx](/battle-interview/nginx.html) 和 [MySQL](/battle-interview/mysql.html) 各自能观测到的数据。
- 并发：把“请求重复”和“两个请求同时修改一行”分开讨论，分别看[接口幂等](/battle-interview/interface-idempotent.html)与[乐观锁和悲观锁](/battle-interview/lock.html)。
