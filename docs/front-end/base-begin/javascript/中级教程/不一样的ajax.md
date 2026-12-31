---
title: 不一样的ajax
permalink: /front-end/base-begin/javascript/intermediate/ajax.html
---

# 不一样的 Ajax

Ajax 不是某个具体的 API，而是「不刷新页面也能和服务器交换数据」这套做法的统称。从最早的 `XMLHttpRequest`（XHR）到 `fetch` 再到 `axios`，底层都是发 HTTP 请求，差别在于写法、错误处理和封装程度。

## XMLHttpRequest

XHR 是最原始的写法，回调多、API 零散，但面试和排查老项目时还是会遇到：

```js
function xhrGet(url) {
  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest()
    xhr.open('GET', url, true)
    xhr.timeout = 5000
    xhr.onreadystatechange = () => {
      // 4 表示请求完成
      if (xhr.readyState === 4) {
        if (xhr.status >= 200 && xhr.status < 300) {
          resolve(JSON.parse(xhr.responseText))
        }
        else {
          reject(new Error(`请求失败：${xhr.status}`))
        }
      }
    }
    xhr.onerror = () => reject(new Error('网络错误'))
    xhr.ontimeout = () => reject(new Error('请求超时'))
    xhr.send()
  })
}

xhrGet('/api/users').then(data => console.log(data))
```

注意 XHR 不会因为 HTTP 状态码 404、500 而触发 `onerror`，要自己在回调里判断状态码。

## fetch

`fetch` 是现代浏览器原生提供的 Promise API，写法简洁很多，但它有两个容易踩的点：HTTP 错误不会 reject，需要自己判断 `response.ok`；响应体需要显式调用 `.json()` 或 `.text()` 读取：

```js
function postJson(url, data) {
  return fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  }).then((res) => {
    if (!res.ok) {
      throw new Error(`请求失败：${res.status}`)
    }
    return res.json()
  })
}

postJson('/api/login', { username: 'admin' })
  .then(res => console.log(res))
  .catch(error => console.error(error.message))
```

默认不带 Cookie，跨域携带凭证要设置 `credentials: 'include'`；上传文件用 `FormData`，不要手动设置 `Content-Type`。

## axios

axios 是 `fetch` 之上的封装，自动转换 JSON、拦截器、取消请求这些功能开箱即用，项目里最常见。用 `interceptors` 可以统一加 token、处理错误：

```js
import axios from 'axios'

const service = axios.create({
  baseURL: '/api',
  timeout: 5000,
})

service.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

service.interceptors.response.use(
  (response) => {
    const { code, data, message } = response.data
    if (code !== 0) {
      return Promise.reject(new Error(message || '业务处理失败'))
    }
    return data
  },
  (error) => {
    if (error.code === 'ECONNABORTED') {
      console.error('请求超时')
    }
    return Promise.reject(error)
  },
)

service.get('/users').then(users => console.log(users))
```

## 跨域与预检

浏览器同源策略限制的是「页面读响应」，请求已经发出去了，只是读不到结果。解决方式有两种：开发环境用代理把请求转发到自己的服务端，生产环境由服务端配置 CORS 响应头（`Access-Control-Allow-Origin` 等）。`Content-Type: application/json` 或自定义请求头会触发 `OPTIONS` 预检，服务端需要允许对应的方法和请求头。

## 小结

- XHR 是基础，fetch 是原生 Promise 版，axios 是项目里最常用的封装
- fetch 只在网络失败时 reject，HTTP 状态码要自己判断
- 统一在拦截器里处理 token 和业务错误，页面只关心数据
- 跨域优先走代理或服务端 CORS，前端改不动时再考虑 JSONP
