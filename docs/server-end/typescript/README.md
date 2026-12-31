---
title: TypeScript
permalink: /server-end/typescript/
---
# TypeScript

读服务端 TypeScript 代码时，可以先问一个具体问题：查不到记录，调用方能看出来吗？

```ts
interface Book {
  id: number
  title: string
}

function findBook(books: Book[], id: number) {
  return books.find(book => book.id === id)
}

const selected = findBook([{ id: 1, title: '网络基础' }], 2)
console.log(selected?.title ?? '未收录')
```

打开严格空值检查后，把光标放在 `selected` 上，编辑器会显示 `Book | undefined`。这里没有手写返回类型，编译器从 `find` 推断出查找可能失败。直接取 `selected.title` 会收到提示，运行上面的写法则会输出“未收录”。

## 带着问题读教程

| 想解决的问题 | 从哪里开始 |
| --- | --- |
| 为什么标了类型，接口仍可能收到错误数据？ | [简介](./基础教程/简介.md)、[快速入门](./基础教程/快速入门.md) |
| 解构后哪些变量可能没有值？ | [变量声明](./基础教程/变量声明.md)、[基础类型](./基础教程/基础类型.md) |
| 如何约定对象的字段、行为和可见性？ | [接口](./基础教程/接口.md)、[类](./基础教程/类.md) |
| 把查找函数复用于不同记录，怎样保留具体返回类型？ | [泛型](./基础教程/泛型.md)、[高级类型](./基础教程/高级类型.md) |

读框架代码中的[装饰器](./基础教程/装饰器.md)时，先核对项目是否启用 [experimentalDecorators](https://www.typescriptlang.org/tsconfig/experimentalDecorators.html)。该篇示例采用实验性装饰器写法。

可以在 [TypeScript Playground](https://www.typescriptlang.org/play) 中切换 [strictNullChecks](https://www.typescriptlang.org/tsconfig/strictNullChecks.html)，对比同一段代码的类型提示。关闭检查不会让缺失的书变成存在的书。
