---
title: 二级域名
permalink: /server-end/domain.html
---

# 二级域名

## 给文档站分配 docs.example.com

按 DNS 层级从右往左读，`com` 是顶级域，`example.com` 是二级域，`docs.example.com` 是它的子域。建站时常说的「给主站加一个二级域名」，通常指的就是增加 `docs` 这样的主机名。无需把主站一起迁走。

在负责 `example.com` 的 DNS 服务商处选择一种方案。下面用文档保留地址演示，不能照填到线上。

| 入口条件 | 主机记录 | 类型 | 示例值 |
| --- | --- | --- | --- |
| 站点有固定 IPv4 | `docs` | A | `192.0.2.10` |
| 站点也能通过 IPv6 访问 | `docs` | AAAA | `2001:db8::10` |
| 托管平台给了接入域名 | `docs` | CNAME | `site.example.net.` |

A 和 AAAA 可以并存，但两个入口都要能提供同一站点。使用普通 CNAME 时，不要再给同名主机设置 A 或 AAAA。记录值不包含 `https://`、端口或路径。若面板会自动补齐区域名，只填 `docs`。

## 切换前后分别验证

假设新服务器已绑定站点域名，并有覆盖该域名的有效证书。改 DNS 之前，用 [curl 的 --resolve](https://curl.se/docs/manpage.html#--resolve) 只给本次请求指定目标 IP，保留原来的主机名和证书校验：

```bash
curl --resolve docs.example.com:443:192.0.2.10 https://docs.example.com/
```

确认响应是新站的特有内容，而不只是状态码成功。切换后用 [dig](https://bind9.readthedocs.io/en/latest/manpages.html#dig-dns-lookup-utility) 分别查看两种地址：

```bash
dig docs.example.com A +noall +answer
dig docs.example.com AAAA +noall +answer
```

若指定地址访问正确，普通访问却仍到旧站，检查应答里的地址、CNAME 链和剩余 TTL。旧缓存未到期时，刚调低的 TTL 不会追溯生效。若地址正确但返回别的网站，检查 [Nginx 的虚拟主机匹配](https://nginx.org/en/docs/http/request_processing.html) 和托管平台的域名绑定。

参考：[DNS 名称与别名规则](https://www.rfc-editor.org/rfc/rfc1034.html#section-3.6.2)、[IPv6 的 AAAA 记录](https://www.rfc-editor.org/rfc/rfc3596.html#section-2)。
