---
title: OAuth 2.0 协议
permalink: /server-end/base/oauth2.html
---

# OAuth 2.0 协议

OAuth 2.0 解决的是「让第三方应用在不拿到用户密码的前提下，访问用户在某平台上的部分数据」。日常见到的微信授权登录、GitHub 登录、第三方调用开放平台接口，背后都是 OAuth 2.0。

## 四种授权模式

- **授权码模式**：有后端服务的应用首选，通过前端跳转换取 code，再由后端用 code 换 token
- **简化模式**：纯前端应用，直接拿 token，安全性差，一般不推荐
- **密码模式**：用户把账号密码交给应用，只适合自家高度信任的应用
- **客户端凭证模式**：机器对机器调用，没有用户参与

## 授权码流程

1. 应用把用户引导到授权页：`GET /authorize?response_type=code&client_id=xxx&redirect_uri=xxx&state=random`
2. 用户同意授权后，平台回调 `redirect_uri?code=xxx&state=random`
3. 应用后端校验 `state`，用 `code` + `client_secret` 换来 `access_token`
4. 拿 `access_token` 调用开放接口，过期后用 `refresh_token` 刷新

```js
// 用 code 换取 token 的请求
const tokenRes = await fetch('https://oauth.example.com/token', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/x-www-form-urlencoded',
  },
  body: new URLSearchParams({
    grant_type: 'authorization_code',
    code,
    redirect_uri: 'https://app.example.com/callback',
    client_id: 'your-client-id',
    client_secret: 'your-client-secret',
  }),
})
const { access_token: accessToken, expires_in: expiresIn } = await tokenRes.json()
console.log(accessToken, expiresIn)
```

`client_secret` 只能放在后端，不能出现在前端代码里。`state` 参数必须随机生成并校验，用来防止 CSRF。

## Token 使用与安全

- 调用接口时把 `access_token` 放 `Authorization: Bearer <token>` 请求头
- token 有效期设短，配合 refresh_token 续期；refresh_token 泄露要能单独吊销
- redirect_uri 严格白名单校验，防止授权码被引到攻击者页面
- 授权范围最小化，只申请业务需要的 scope

## 小结

- 有后端用授权码模式，纯前端优先 PKCE，客户端凭证用于服务间调用
- code 一次性使用，state 防 CSRF，client_secret 只存在于服务端
- access_token 短期有效，refresh_token 单独存储并支持吊销
- 回调地址白名单、scope 最小化，是安全评审必查项
