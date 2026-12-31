---
title: 反向代理
permalink: /server-end/nginx-proxy.html
---

# 反向代理

## 让 /api/ 和静态页面共用域名

假设 Nginx 直接接收访客请求，站点已有 `server` 配置。同一台机器的 `127.0.0.1:3000` 上有一个只读文件服务，能直接访问 `/index.html`。希望浏览器请求 `/api/index.html` 时拿到这个文件，同时保留原来的静态首页。

在目标 `server` 中添加：

```nginx
location /api/ {
    proxy_pass http://127.0.0.1:3000/;
    proxy_set_header Host $host;
    proxy_set_header X-Forwarded-Proto $scheme;
    proxy_set_header X-Forwarded-For $remote_addr;
}
```

这里 Nginx 是唯一公网入口，用实际连接地址覆盖访客传入的转发地址。若前面还有 CDN 或负载均衡，`$remote_addr` 可能是上一跳地址，协议也可能已改变；需要先划定可信代理范围。上游服务若运行在另一个容器中，回环地址也要换成 Nginx 所在网络能访问的地址。

### proxy_pass 末尾的斜杠

对同一个请求 `/api/index.html?v=2`，普通前缀匹配且没有额外重写时，结果如下：

| `proxy_pass` 的值 | 上游接收的路径与参数 |
| --- | --- |
| `http://127.0.0.1:3000` | `/api/index.html?v=2` |
| `http://127.0.0.1:3000/` | `/index.html?v=2` |
| `http://127.0.0.1:3000/files/` | `/files/index.html?v=2` |

原因是 [proxy_pass 带 URI 时会替换匹配的前缀](https://nginx.org/en/docs/http/ngx_http_proxy_module.html#proxy_pass)。上游本来就有 `/api/` 路由时，应选择第一行。

### 用两次请求定位问题

按 [Nginx 命令行说明](https://nginx.org/en/docs/switches.html)先用 `nginx -t` 检查配置，通过后再执行 `nginx -s reload`。假设本站在本机监听 HTTP 80 端口：

```bash
curl -i 'http://127.0.0.1:3000/index.html?v=2'
curl -i -H 'Host: docs.example.com' 'http://127.0.0.1/api/index.html?v=2'
```

比较正文中的文件标记，再看上游访问日志里的实际路径。直连成功而代理返回 404，先看前缀和 Host；若返回 502，先从 Nginx 所在网络检查上游地址、监听端口和错误日志。不要把包含查询参数或 Cookie 的完整日志贴到公开渠道。
