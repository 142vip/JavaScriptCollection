---
title: SSL证书配置
permalink: /server-end/ssl.html
---

# SSL证书配置

SSL 证书是一个数字证书，用于认证网站的身份并启用加密连接。
SSL 代表安全套接字层，是一个**安全协议**，可在Web 服务器和Web 浏览器之间创建加密链接。

公司和组织需要在其网站上添加SSL 证书，以保护在线交易并保持客户信息的私密性和安全性

遵守 SSL协议，由受信任的数字证书颁发机构CA，在验证服务器身份后颁发，具有服务器身份验证和数据传输加密功能。

## 申请SSL证书

现在常说的「SSL 证书」通常用于 HTTPS 的 TLS 连接。以给单个站点申请 Let's Encrypt 证书为例，先选择能长期重复完成的域名验证方式，续期时还需要它。

- **HTTP-01**：域名已解析到自己的 Web 服务器，公网能访问 80 端口，适合下面的示例。
- **DNS-01**：在 `_acme-challenge` 对应名称下发布 TXT 记录，适合通配符证书或无法开放 80 端口的场景。自动续期时尽量使用权限受限的 DNS 凭据。

### 用现有站点完成 HTTP 验证

下面假设已安装 Certbot，Nginx 的 HTTP 站点根目录是 `/var/www/docs`。把 `docs.example.com` 替换成自己管理的真实域名。如果有多个入口，包括 [IPv6 地址](https://letsencrypt.org/docs/ipv6-support/)，都要能提供验证文件。

先在站点根目录的 `.well-known/acme-challenge/` 下放一个只含 `probe-ok` 的临时文件 `probe.txt`，从外网检查：

```bash
curl -i http://docs.example.com/.well-known/acme-challenge/probe.txt
```

预期直接返回 `200` 和 `probe-ok`。若得到登录页、单页应用首页或拒绝访问，先排除该目录的鉴权、兜底路由或隐藏文件拦截。检查后移除探测文件，再用有相应权限的账号执行：

```bash
certbot certonly --webroot -w /var/www/docs -d docs.example.com
certbot certificates
```

`-w` 指向站点根目录，不是验证子目录。`certonly` 只申请证书，不会替你启用 HTTPS。根据第二条命令显示的实际路径，在对应的 Nginx `server` 中配置以下指令：

```nginx
listen 443 ssl;
ssl_certificate /etc/letsencrypt/live/docs.example.com/fullchain.pem;
ssl_certificate_key /etc/letsencrypt/live/docs.example.com/privkey.pem;
```

私钥不要放进站点目录、镜像或代码仓库。`nginx -t` 通过后再用 `nginx -s reload` 加载，执行 `curl -I https://docs.example.com/` 检查握手和站点响应，不要用 `-k` 绕过校验。

### 确认证书能续期

执行 `certbot renew --dry-run` 演练续期，另行确认定时任务已启用，并在实际续期成功的部署钩子中检查和重载 Nginx。演练通过不代表定时任务已配置，也不代表公网入口已换上新证书。

参考：[Let's Encrypt 验证方式](https://letsencrypt.org/zh-cn/docs/challenge-types/)、[Certbot 申请与续期](https://eff-certbot.readthedocs.io/en/stable/using.html)、[Nginx HTTPS 配置](https://nginx.org/en/docs/http/configuring_https_servers.html)。
