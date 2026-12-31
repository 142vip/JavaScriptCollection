---
title: 网关
permalink: /microservice/gateway.html
---

# 网关

## 转发时要不要保留路径前缀？

客户端请求 `GET /api/orders/A17?detail=1`，订单服务只注册了 `/orders/:id`。这时网关要去掉 `/api/` 前缀，同时保留查询参数。以 NGINX 的普通前缀匹配为例，下面的片段放在 `http` 内，假设本机 8100 端口已有订单服务。

```nginx
limit_req_zone $binary_remote_addr zone=orders:10m rate=5r/s;

server {
    listen 127.0.0.1:8080;
    location /api/ {
        limit_req zone=orders burst=10 nodelay;
        limit_req_status 429;
        proxy_pass http://127.0.0.1:8100/;
    }
}
```

用 `curl -i 'http://127.0.0.1:8080/api/orders/A17?detail=1'` 请求一次，对照上游访问日志。只改 `proxy_pass` 末尾的斜杠，结果就不同：

| 写法 | 上游收到的请求目标 |
| --- | --- |
| `http://127.0.0.1:8100/` | `/orders/A17?detail=1` |
| `http://127.0.0.1:8100` | `/api/orders/A17?detail=1` |

第一种指定了 URI `/`，用它替换命中的前缀；第二种没指定 URI。这里没有正则匹配或额外的 `rewrite`，不能直接套到任意重写规则上。

### 哪些请求不该到达上游？

示例按来源地址限速。`burst=10 nodelay` 允许一定数量的超额请求立即通过，额度耗尽才返回 429，并非每秒固定放行 15 次。若网关前还有反向代理，先确认网关看到的来源地址，否则可能把所有用户算进同一份额度。

限流也不等于鉴权。需要统一校验登录态时，可用 `auth_request` 让鉴权服务先处理子请求：2xx 放行，401 或 403 拒绝。订单是否属于当前用户，仍要由能查到订单归属的服务判断。

参考：[proxy_pass 的 URI 替换规则](https://nginx.org/en/docs/http/ngx_http_proxy_module.html#proxy_pass)、[请求限速](https://nginx.org/en/docs/http/ngx_http_limit_req_module.html)、[鉴权子请求](https://nginx.org/en/docs/http/ngx_http_auth_request_module.html)。
