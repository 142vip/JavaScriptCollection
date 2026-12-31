---
title: 前端读写cookie
permalink: /front-end/front-framework/nuxt/cookie.html
---

# 前端读写 Cookie

Cookie 是服务端和浏览器之间共享的小段文本，常用来存登录态、主题偏好。浏览器端用 `document.cookie` 读写，但接口不太友好，Nuxt 里推荐用 `useCookie` 或 `cookie-universal` 这类封装。

## 原生写法

`document.cookie` 读取时返回整段字符串，写入时每次只能设置一个键值对，属性和值拼在一起：

```js
function setCookie(name, value, days = 7) {
  const expires = new Date(Date.now() + days * 86400000).toUTCString()
  document.cookie = `${encodeURIComponent(name)}=${encodeURIComponent(value)}; expires=${expires}; path=/; SameSite=Lax`
}

function getCookie(name) {
  const target = `${encodeURIComponent(name)}=`
  const item = document.cookie.split('; ').find(row => row.startsWith(target))
  return item ? decodeURIComponent(item.slice(target.length)) : null
}

function removeCookie(name) {
  document.cookie = `${encodeURIComponent(name)}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/`
}

setCookie('theme', 'dark')
console.log(getCookie('theme'))
removeCookie('theme')
```

写入时要注意属性：`path=/` 保证整个站点都能读到，生产环境加上 `Secure` 只在 HTTPS 下发送，`SameSite` 防止跨站请求伪造，`HttpOnly` 只能在服务端设置，前端 JS 读不到。

## Nuxt 中使用 useCookie

`useCookie` 在服务端和客户端都能用，SSR 场景下第一次请求就能拿到 Cookie 值，避免闪屏：

```vue
<script setup>
const theme = useCookie('theme', {
  maxAge: 60 * 60 * 24 * 7,
  sameSite: 'lax',
  default: () => 'light',
})

function toggleTheme() {
  theme.value = theme.value === 'light' ? 'dark' : 'light'
}
</script>

<template>
  <button @click="toggleTheme">
    当前主题：{{ theme }}
  </button>
</template>
```

注意 `useCookie` 在服务端渲染时会在响应头里设置 `Set-Cookie`，客户端直接操作 `document.cookie` 的话，服务端渲染阶段拿不到最新值，主题、语言这类会影响首屏显示的配置优先用 `useCookie`。

## 安全建议

- 登录凭证优先放 `HttpOnly` Cookie，前端 JS 读不到，能降低 XSS 窃取风险
- 不要存密码、密钥等敏感信息
- 单个 Cookie 大小限制约 4KB，超了要拆分或改用 `localStorage`
- 跨域接口需要携带 Cookie 时，服务端设置 `Access-Control-Allow-Credentials: true`，前端 `credentials: 'include'`，且 `Access-Control-Allow-Origin` 不能用 `*`

## 小结

- 原生 `document.cookie` 简单但易出错，封装读写函数或使用现成库
- Nuxt 中用 `useCookie` 保证服务端和客户端状态一致
- 敏感凭证交给 `HttpOnly` + `Secure`，前端只存非敏感偏好
- 跨域携带 Cookie 要两边同时配置，缺一个都会失败
