---
title: Egg 中的 JWT 验签与声明校验
permalink: /server-end/framework/egg-practice/jwt.html
---

# Egg 中的 JWT 验签与声明校验

JWT 是传递一组声明的格式。常见的签名令牌采用 JWS，签名用于验证来源和完整性，**不会隐藏载荷**。需要保密时涉及另一套机制 JWE。这里仅讨论 Egg 3.x 接口如何接收受信任身份服务签发的短期访问令牌，不在令牌里放密码、密钥或隐私资料。

## 给文章接口限定签发方和受众

假设系统约定使用 RS256，访问令牌必须包含有效期 `exp` 和非空主体标识 `sub`。应用使用 `jsonwebtoken` 9.x，启动时已从可信配置加载并核实签发方的公钥。下面的 `publicKey`、`issuer` 和 `audience` 是传入中间件的配置项，不取自请求。

```js
// app/middleware/access_token.js
const jwt = require('jsonwebtoken')

module.exports = ({ publicKey, issuer, audience }) => {
  return async function accessToken(ctx, next) {
    const match = /^Bearer +(\S+)$/i.exec(ctx.get('Authorization'))
    if (!match) {
      ctx.throw(401, '需要访问令牌')
    }

    let claims
    try {
      claims = jwt.verify(match[1], publicKey, {
        algorithms: ['RS256'],
        issuer,
        audience,
      })
    }
    catch (error) {
      if (!(error instanceof jwt.JsonWebTokenError)) {
        throw error
      }
      ctx.throw(401, '访问令牌无效或已过期')
    }

    if (typeof claims?.sub !== 'string' || !claims.sub.trim()
      || !Number.isFinite(claims.exp)) {
      ctx.throw(401, '访问令牌缺少必要声明')
    }

    ctx.state.subject = claims.sub
    await next()
  }
}
```

将中间件挂到受保护的路由前，并在启动时拒绝缺少任一配置项的部署。`verify` 会检查提供的签名、签发方、受众，以及存在的 `exp`、`nbf` 等时间条件。**检查已有的过期时间与要求令牌必须包含过期时间是两件事**，因此示例还显式要求 `exp`。JWT 时间戳按秒计。

## 验签成功不等于有编辑权限

文章服务从 `ctx.state.subject` 获取主体，再根据文章归属和当前权限决定能否修改。`await next()` 特意放在验签的异常捕获之外，否则后续业务故障容易被误报为认证失败。

| 测试条件 | 预期 |
| --- | --- |
| 未登录、令牌过期或受众不匹配 | 401，不进入文章处理函数 |
| 认证成功，但没有该文章的编辑权限 | 授权层返回 403，不写入 |
| 认证和授权均成功，存储服务故障 | 按服务故障处理，不提示重新登录 |

只通过 HTTPS 传送访问令牌，日志和错误响应均不回显原文。若业务要求立即撤销访问，还需接入服务端撤销或会话状态检查，不能仅靠等待过期。

参考：[RFC 7519 的声明定义](https://www.rfc-editor.org/rfc/rfc7519.html#section-4.1)、[RFC 8725 的验证建议](https://www.rfc-editor.org/rfc/rfc8725.html#section-3) 与 [jsonwebtoken 验证接口](https://github.com/auth0/node-jsonwebtoken#jwtverifytoken-secretorpublickey-options-callback)。
