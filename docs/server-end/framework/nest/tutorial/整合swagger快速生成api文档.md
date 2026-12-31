---
title: 整合swagger快速生成api文档
permalink: /server-end/framework/nest-tutorial/swagger.html
---

# 整合swagger快速生成api文档

接口能在 Swagger UI 中展开，不代表字段和真实响应一致。下面先生成一份 OpenAPI 文档，再核对一个列表接口的响应模型。

## 原生 Nest 入口

选择与 Nest 主版本兼容的 `@nestjs/swagger`。在入口中，先完成路由前缀等设置，再注册文档，最后监听端口。下面仅在明确指定的开发环境开放文档：

```ts
import { NestFactory } from '@nestjs/core'
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger'
import { AppModule } from './app.module'

async function bootstrap() {
  const app = await NestFactory.create(AppModule)
  if (process.env.NODE_ENV === 'development') {
    const config = new DocumentBuilder()
      .setTitle('书架接口')
      .setVersion('1.0')
      .build()

    SwaggerModule.setup('docs', app, () => SwaggerModule.createDocument(app, config))
  }
  await app.listen(3000)
}

void bootstrap()
```

以 `NODE_ENV=development` 启动后，`/docs` 是交互页面，`/docs-json` 是供工具读取的描述文件。若不需要公开文档，应控制整个 `setup` 调用，而不只是隐藏页面入口。

## 声明数组的元素类型

```ts
import { Controller, Get } from '@nestjs/common'
import { ApiOkResponse, ApiProperty } from '@nestjs/swagger'

export class BookVo {
  @ApiProperty({ example: '网络基础' })
  public title!: string
}

@Controller('books')
export class BooksController {
  @Get()
  @ApiOkResponse({ type: BookVo, isArray: true })
  public list(): BookVo[] {
    return [{ title: '网络基础' }]
  }
}
```

把 `BooksController` 注册到模块后，在 `/docs-json` 搜索 `/books`，检查 GET 成功响应是否为数组，再到 `components.schemas.BookVo` 查看 `title`。没有启用 Swagger 编译插件时，单靠类属性的类型标注可能只得到一个空模型。`@ApiProperty` 描述字段，不承担入参校验。

## 使用 @142vip/nest 时，谁负责包装分页？

core-x 的 `apps/nest-demo` 使用 `NestStarter`，启动器在 `enableSwagger` 开启且提供 `swagger` 配置时按 `swagger.docPath` 注册文档，并加入通用响应模型。不需要再执行上面的原生入口。

在这个已注册 `ResponseInterceptor` 的环境里，可以把上面的列表改成分页接口。将上面的 `BookVo` 单独放入 `book.vo.ts`，用下面的控制器替换原控制器。这里固定返回第二页，演示最后一页不足一整页的情况：

```ts
import type { PaginationResponse } from '@142vip/nest'
import { ApiResponsePagination } from '@142vip/nest'
import { Controller, Get } from '@nestjs/common'
import { BookVo } from './book.vo'

@Controller('books')
export class BooksController {
  @Get()
  @ApiResponsePagination(BookVo)
  public list(): PaginationResponse<BookVo> {
    return {
      pageNum: 2,
      pageSize: 2,
      total: 3,
      records: [{ title: '网络基础' }],
    }
  }
}
```

处理函数只返回分页数据。装饰器声明记录模型，拦截器调用 `PaginationVo.format`，按总条数和页大小计算出 `pageCount: 2`，再包装为 `{ success: true, data: ... }`。验证时查看 `data.records` 的长度是否为 1、`data.total` 是否仍为 3。若应用只用了装饰器而没有注册拦截器，文档声明本身不会生成这层响应。

参考：[OpenAPI 接入](https://docs.nestjs.com/openapi/introduction)、[模型与属性](https://docs.nestjs.com/openapi/types-and-parameters)、[响应声明](https://docs.nestjs.com/openapi/operations)、[@142vip/nest](https://www.npmjs.com/package/@142vip/nest)。
