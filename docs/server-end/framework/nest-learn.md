---
title: NestJS 框架
permalink: /server-end/framework/nest-learn.html
---

# NestJS 框架

接手一个 NestJS 项目，想弄清 `GET /books/42` 的响应是怎么生成的，可以先从入口文件找到根模块，再沿着请求依次看路由、参数处理和返回值。

| 读代码时的问题 | 先找什么 |
| --- | --- |
| 端口在哪里设置？ | [入口文件与根模块](./nest/tutorial/项目创建初始化入门.md) |
| 控制器里的服务是谁创建的？ | [模块的 providers 和 exports](./nest/tutorial/核心基础概念.md) |
| 为什么路径里的 `42` 变成了数字？ | [参数装饰器和管道](./nest/tutorial/接口路由请求传参.md) |
| 为什么控制器没有返回 `success`，客户端却收到了？ | [响应拦截器和 Swagger 声明](./nest/tutorial/整合swagger快速生成api文档.md) |

## 从入口识别项目约定

原生应用通常能在 `main.ts` 找到 `NestFactory.create(AppModule)`。而 core-x 的 `apps/nest-demo/src/main.ts` 把启动交给了另一个包：

```ts
import { NestStarter } from '@142vip/nest-starter'
import { AppModule } from './app.module'
import { Config } from './config'

void NestStarter.getInstance().start(AppModule, Config)
```

这里的 `Config` 是示例应用自己的配置类。启动器先加载配置，再解析业务根模块。示例的 `AppModule.register()` 总是导入配置和 REST 示例模块，只有提供了对应配置才导入 Redis、TypeORM 示例模块。这个调用时机是启动器的约定，不能推断所有 Nest 应用都会自动调用同名静态方法。

阅读这类项目时，先查启动器是否已经监听端口、注册响应拦截器，再决定要不要在业务模块里补配置。单独引入 [@142vip/nest](https://www.npmjs.com/package/@142vip/nest) 的装饰器不会替应用完成这些步骤。

参考：[Nest 动态模块](https://docs.nestjs.com/fundamentals/dynamic-modules)、[@142vip/nest-starter](https://www.npmjs.com/package/@142vip/nest-starter)。
