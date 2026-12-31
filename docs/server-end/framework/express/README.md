---
title: Express框架
permalink: /server-end/framework/express-tutorial/
---

# Express框架

遇到一个 Express 接口没有按预期返回时，先拿到一条完整的请求，再按注册顺序读代码。以查询一本书为例：

```bash
curl -i 'http://localhost:3000/books/42?lang=zh'
```

这里假设应用已经提供图书接口。`GET` 和 `/books/42` 参与路由匹配，`lang=zh` 不参与；命中路由后，才轮到处理函数决定是否有这个语言的版本。

## 从现象找到入口

| 现象 | 先确认什么 | 对应章节 |
| --- | --- | --- |
| 连接不上 | 进程是否监听了请求的端口 | [快速入门](./tutorial/快速入门.md) |
| 返回 404 | 路由的挂载前缀、方法、顺序 | [路由的使用](./tutorial/路由的使用.md) |
| 请求一直挂起 | 哪一层既没有发送响应，也没有调用 `next` | [中间件](./tutorial/中间件.md) |
| 读不到提交的数据 | 请求类型和解析器是否匹配 | [框架 API](./tutorial/框架API方法.md) |
| 查不到记录或查询失败 | 区分空结果和执行错误 | [数据库集成](./tutorial/数据库集成.md)、[错误处理](./tutorial/错误处理.md) |

第一次接触 Express，可以从[框架概念](./tutorial/框架概念简介.md)入手。已有项目则先用 `pnpm list express` 看直接依赖的主版本，再查对应的 [4.x API](https://expressjs.com/en/4x/api/) 或 [5.x 迁移说明](https://expressjs.com/en/guide/migrating-5.html)。旧教程里的路径模式和异步错误处理尤其值得对照。
