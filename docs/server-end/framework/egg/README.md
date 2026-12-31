---
title: Egg.js框架
permalink: /server-end/framework/egg-tutorial/
---

# Egg框架

读一个已有的 Egg 项目，先挑一个能在本地复现的请求，比从头翻配置更容易看清各个文件的分工。本专题以 **Egg 3.x 的 JavaScript / CommonJS 应用**为主，早期文章和旧插件按各自说明阅读。先看项目清单里的 `egg` 版本，再看锁文件里实际安装的插件版本。

## 跟一次文章列表请求

假设浏览器请求 `GET /topics/7/articles?page=2`，页面却一直显示第一页。从哪里查？

| 顺序 | 去哪里看 | 要回答的问题 |
| --- | --- | --- |
| 1 | [路由](./tutorial/路由.md) | `app/router.js` 注册的路径是 `/topics/:id/articles` 吗？ |
| 2 | [接口参数获取](./tutorial/接口参数获取.md) | `id` 和 `page` 是否从各自的位置读取？页码是否已转成正整数？ |
| 3 | [控制器](./tutorial/控制器.md) 与 [服务](./tutorial/服务.md) | Controller 传给 Service 的是第二页吗？每页 10 条时，查询应跳过前 10 条。 |
| 4 | [egg-redis](./plugin/egg-redis.md) | 如果命中缓存，键里是否同时包含主题、页码和影响结果的其他条件？ |
| 5 | [日志输出](./tutorial/日志输出.md) | 两次请求的分页参数和缓存命中情况有什么不同？ |

从零搭项目可先读[快速入门](./tutorial/快速入门.md)和[框架对象](./tutorial/框架对象.md)。处理启动时的初始化，再看 [Egg 生命周期](./tutorial/Egg生命周期.md)，不要把每次请求的状态放在 `app` 上。

## 按功能选读

- **做表单**：用 [EJS](./plugin/egg-view-ejs.md) 生成页面，提交前了解 [CSRF 与 XSS 防护](./tutorial/CSRF防范和XSS攻击.md)，提交后用 [egg-validate](./plugin/egg-validate.md) 校验字段。
- **保留登录状态**：先分清 [Cookie](./tutorial/Cookie的基本使用.md) 与 [Session](./tutorial/Session的基本使用.md)。如果接口接收外部签发的令牌，另读 [JWT 验签与声明校验](./practice/JWT加密和校验.md)。
- **换头像**：先在[浏览器裁剪图片](./practice/图片前端在线剪辑.md)，再由[上传接口](./practice/文件上传后台处理.md)独立限制文件并清理临时目录。

版本对照：[Egg 3.x 文档](https://v3.eggjs.org/) · [Egg 主站](https://eggjs.org/zh-CN/)。
