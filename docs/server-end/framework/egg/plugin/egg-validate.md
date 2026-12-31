---
title: egg-validate
permalink: /server-end/framework/egg-plugin/egg-validate.html
---

# egg-validate

> 参数校验

在 Egg 3.x 中，`egg-validate` 用来检查请求数据是否满足声明的规则。例如“新建栏目”要求名称去掉首尾空白后有 2 到 30 个字符，栏目代号只允许小写字母、数字与连字符。代号是否已被其他栏目使用，则要查业务数据。

## 校验通过后，只取需要的字段

项目依赖 `egg-validate` 后，在 `config/plugin.js` 声明：

```js
exports.validate = { enable: true, package: 'egg-validate' }
```

下面以已解析的 JSON 请求体为例，方法只回显将交给 Service 的数据，便于单独验证规则。

```js
// app/controller/topic.js
const { Controller } = require('egg')

const rule = {
  name: { type: 'string', trim: true, min: 2, max: 30 },
  slug: { type: 'string', format: /^[a-z][a-z0-9-]{1,29}$/ },
}

module.exports = class TopicController extends Controller {
  async preview() {
    const { ctx } = this
    const body = ctx.request.body
    ctx.validate(rule, body)
    ctx.body = { name: body.name.trim(), slug: body.slug }
  }
}
```

`ctx.validate(rule)` 默认检查请求体。要检查查询参数，显式传入 `ctx.validate(queryRule, ctx.query)`，并注意查询值通常是字符串。这里的 `slug` 还要求以字母开头，总长 2 到 30。

| 传入的 JSON | 到达控制器后的预期 |
| --- | --- |
| `{"name":"  后端  ","slug":"web-2"}` | 回显 `{"name":"后端","slug":"web-2"}` |
| `{"name":"   ","slug":"web-2"}` | 去除空白后不满足长度要求 |
| `{"name":"后端","slug":"Web"}` | 代号格式不符合规则 |
| `{"name":"后端","slug":"web","pinned":true}` | 回显结果不包含 `pinned` |

## 抛出异常还是收集错误

`ctx.validate` 不通过时会抛出状态为 422 的异常，字段详情在异常的 `errors` 中；最终响应格式由应用的错误处理决定。批量导入需要逐行汇总时，可以改用 `app.validator.validate(rule, row)` 获取错误列表，把行号与字段错误一起返回。不要把校验通过误认为所有额外字段都允许写入。

参考：[egg-validate 插件](https://github.com/eggjs/egg-validate)、[parameter 规则](https://github.com/node-modules/parameter) 和 [Egg 3 参数校验](https://v3.eggjs.org/zh-CN/basics/controller/)。
