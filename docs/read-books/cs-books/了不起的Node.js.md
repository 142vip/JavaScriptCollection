---
title: 了不起的Node.js
permalink: /read-books/cs-books/smashing-nodejs.html
---

# 了不起的Node.js

## 从聊天室读懂两种边界

Guillermo Rauch 的《了不起的 Node.js》在介绍 TCP 时用到了聊天程序，后面又讨论 WebSocket 和 Socket.IO。翻看[原版目录](https://www.wiley.com/en-us/smashing-node.js-javascript-everywhere-p-9781119962595)，可以带着同一个问题往下读：有人连发两条消息，接收方凭什么知道这是两条？

先只看 TCP。[RFC 9293 第 3.7 节](https://www.rfc-editor.org/rfc/rfc9293.html#section-3.7)说明，发送端调用写入的边界与接收端读到的数据块没有一一对应关系。一次 `data` 事件可能只有半句话，也可能带来好几句。中文还多一个麻烦：数据块甚至能断在一个字的中间。

## 不开端口也能复现

约定每条消息以一个换行符 `\n` 结束，消息内容本身不含换行。下面是独立的 Node.js ES 模块示例，故意把第一个汉字拆开，再把第一条消息的结尾和第二条的开头放在同一块。

```js
import assert from 'node:assert/strict'
import { Buffer } from 'node:buffer'
import { StringDecoder } from 'node:string_decoder'

const bytes = Buffer.from('你好\n再见\n')
const chunks = [bytes.subarray(0, 1), bytes.subarray(1, 10), bytes.subarray(10)]
const decoder = new StringDecoder('utf8')
const messages = []
let pending = ''

for (const chunk of chunks) {
  const lines = (pending + decoder.write(chunk)).split('\n')
  pending = lines.pop() ?? ''
  messages.push(...lines)
}

pending += decoder.end()
assert.equal(pending, '')
assert.deepEqual(messages, ['你好', '再见'])
```

第一块只有一个字节，解码器暂时不输出字符。第二块到达后，已经能交付「你好」，但「再」还得留在 `pending` 里。这里有两份不同的等待：[StringDecoder](https://nodejs.org/api/string_decoder.html) 等一个字符的剩余字节，应用等一条消息的结束标记。每个连接都要有自己的状态，否则两个人的半句话可能拼在一起。

把最后一个换行符删掉，第一条断言就会失败。这是协议选择的结果：断开连接不能代替换行。真实服务还要限制单条消息的字节数，避免对方始终不换行而不断占用内存。

## 广播时，谁在等谁？

收到一条完整消息后，即使通过事件通知所有订阅者，也不代表它们并行处理。[EventEmitter](https://nodejs.org/api/events.html#asynchronous-vs-synchronous) 会按注册顺序同步调用监听器；某个监听器长时间做计算，后面的监听器也得等。

另一种慢发生在发送端。[socket.write()](https://nodejs.org/api/net.html#socketwritedata-encoding-callback) 返回 `false` 时，这一块已经交给流处理，不应原样再发一次。应暂停向该连接追加数据，等 `drain` 后再继续，同时处理连接关闭和错误。若某个听众一直跟不上，是允许其丢掉旧消息，还是断开后补读？这需要聊天室自己约定。
