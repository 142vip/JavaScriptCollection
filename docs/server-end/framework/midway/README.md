---
title: MidWay
permalink: /server-end/framework/midway/
---

# Midway：把业务规则放进服务

假设网页和导出接口都要显示书架名称。两边都可以从查询串读出语言，但不应各自维护翻译和回退规则。可以让控制器负责[读取请求参数](../midway-learn.md)，让一个不依赖 HTTP 上下文的服务负责选词。

## 提供服务

在类式 Midway 项目的 `src/service/shelf.ts` 中，用 `@Provide()` 标记容器需要管理的类：

```ts
import { Provide } from '@midwayjs/core'

@Provide()
export class ShelfService {
  public label(lang?: string): string {
    return lang === 'en' ? 'New arrivals' : '新书上架'
  }
}
```

## 在控制器中注入

在 `src/controller/display.ts` 中引入服务类。这里需要运行时的类，不能把它改成仅用于类型检查的 `import type`。

```ts
import { Controller, Get, Inject, Query } from '@midwayjs/core'
import { ShelfService } from '../service/shelf'

@Controller('/display')
export class DisplayController {
  @Inject()
  private shelfService!: ShelfService

  @Get('/label')
  public label(@Query('lang') lang?: string) {
    return { text: this.shelfService.label(lang) }
  }
}
```

`GET /display/label?lang=en` 返回 `{"text":"New arrivals"}`。不带查询串或给出暂不支持的语言时，均返回中文。导出接口可以注入同一个服务类，不必伪造请求对象来调用控制器。

::: details 为什么手动 new 控制器时服务为空？

`!` 只是告诉 TypeScript 这个属性会在构造函数之外完成初始化，真正赋值的是 Midway 容器。直接 `new DisplayController()` 绕过了容器。只测试选词规则时，可以直接实例化这里没有依赖的 `ShelfService`；要验证注入是否成功，则应通过应用容器取得控制器或发起 HTTP 请求。

:::

参考：[Midway 服务和注入](https://midwayjs.org/docs/service)、[依赖注入容器](https://midwayjs.org/docs/container)。
