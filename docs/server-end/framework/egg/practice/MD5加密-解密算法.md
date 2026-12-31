---
title: MD5 是摘要，不是加密：文件校验与安全选型
permalink: /server-end/framework/egg-practice/md5.html
---

# MD5 是摘要，不是加密：文件校验与安全选型

旧的下载清单里常有一列 `md5`。它记录的是文件内容的摘要，不是密文，没有对应的“解密”操作。接手 Egg 文件服务时，先确认这列值原本用来回答什么问题，再决定如何迁移。

| 实际需求 | 适合的处理 |
| --- | --- |
| 兼容旧清单，检查非恶意传输差错 | 明确标注旧字段的用途，不把它当作安全凭据 |
| 新增文件内容校验 | 对最终文件字节计算 SHA-256，并通过可信渠道取得预期值 |
| 确认发布者身份 | 验证发布者的数字签名，事先确认信任的公钥 |
| 保存用户密码 | 采用专用密码哈希库，例如 Argon2id，由库管理独立随机盐和成本参数 |

## 在服务端计算新文件的摘要

以下函数适用于 Egg 3.x 的 Node.js 服务层，输入是服务端已确认的本地文件路径。按流读取，避免为整个文件分配一块等大的内存。

```js
const { createHash } = require('node:crypto')
const { createReadStream } = require('node:fs')

async function sha256File(filepath) {
  const hash = createHash('sha256')
  for await (const chunk of createReadStream(filepath)) {
    hash.update(chunk)
  }
  return hash.digest('hex')
}
```

同一份文件只改文件名，结果仍应相同；给文本末尾补一个换行，文件字节已经改变，结果应不同。输出是 64 个十六进制字符。读取失败时让异常上抛，不要把未读完的内容登记为完整文件。

## 摘要对应哪一份文件？

如果上传的是原图，下载的是重新编码后的头像，就对**实际提供下载的版本**计算摘要。把算法名和摘要值一起记录，例如独立存储 `sha256` 字段。迁移时从可信的原文件重新计算，缺少原文件的记录保留“待核验”状态，不能把旧摘要再算一次当作新文件摘要。

文件与预期值都由同一未经验证的上传请求提供时，两者一致也不能证明文件来自可信发布者。摘要校验同样不能代替上传格式检查和访问控制。

参考：[RFC 6151 对 MD5 用途的限制](https://www.rfc-editor.org/rfc/rfc6151.html#section-2)、[Node.js Hash 接口](https://nodejs.org/api/crypto.html#class-hash) 和 [OWASP 密码存储指南](https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html)。
