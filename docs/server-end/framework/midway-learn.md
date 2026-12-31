---
title: Midway.js框架
permalink: /server-end/framework/midway-learn.html
---
# Midway.js

Midway 可以在不同的 Web 框架上组织 TypeScript 应用。下面选用 Koa 模板的类式控制器，看看一条请求如何对应到一个方法。其他模板的启动方式和上下文类型可能不同。

## 从路径和查询串分别取值

按[创建第一个应用](https://midwayjs.org/docs/quickstart)选择 Koa 项目，在 `src/controller/shelf.ts` 添加一个控制器：

```ts
import { Controller, Get, Param, Query } from '@midwayjs/core'

@Controller('/shelves')
export class ShelfController {
  @Get('/:code')
  public detail(
    @Param('code') code: string,
    @Query('lang') lang?: string,
  ) {
    return {
      code,
      language: lang === 'en' ? 'en' : 'zh',
    }
  }
}
```

执行模板的 `npm run dev` 后，以终端显示的监听端口为准。若使用默认的 7001，可以对照下面两个请求：

```bash
curl 'http://127.0.0.1:7001/shelves/007?lang=en'
curl 'http://127.0.0.1:7001/shelves/007?code=008'
```

第一个结果是 `{"code":"007","language":"en"}`。第二个仍然取路径里的 `007`，语言回退为 `zh`。查询串里即使有同名的 `code`，也不会覆盖 `@Param('code')`。

这里的 `lang` 只用于选择语言，不是任意文件名或模板名。如果多个接口要共享选择规则，可以把它放进[由容器管理的服务](./midway/README.md)。有关路径前缀和参数来源，参见 [Midway 路由和控制器](https://midwayjs.org/docs/controller)。
