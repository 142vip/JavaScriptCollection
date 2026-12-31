---
title: 写一个能停下来的工具循环
permalink: /ai-agent/tools.html
---

# 写一个能停下来的工具循环

先不接模型。让一个函数扮演决策者，每次只提出一个动作，观察程序是否按预期执行。这样出了错，可以先排除网络和模型随机性的影响。

## 一次调用怎样走完

```mermaid
sequenceDiagram
  participant M as 决策函数
  participant H as 宿主程序
  participant T as 检索工具
  H->>M: 当前证据为空
  M-->>H: 搜索退订
  H->>T: 校验参数后执行
  T-->>H: 返回 N1
  H->>M: 传入 N1
  M-->>H: 引用 N1
  H->>H: 检查编号，输出原文
```

## 在本地运行

下面的 JavaScript 可直接在浏览器控制台或 Node.js 中运行。这里故意只允许引用原文：模型可以挑选资料，却不能改写规则。

```js
const notes = [
  { id: 'N1', title: '退订规则', text: '开课前可以申请退订。' },
  { id: 'N2', title: '退款到账', text: '审核通过后，原路退回。' },
]

function run(decide, limit = 3) {
  const evidence = new Map()
  const seen = new Set()
  for (let step = 0; step < limit; step++) {
    const action = decide(Array.from(evidence.values()))
    if (action?.type === 'answer') {
      const note = evidence.get(action.id)
      return note ? `[${note.id}] ${note.text}` : '缺少依据'
    }
    if (action?.type !== 'search' || typeof action.query !== 'string')
      return '无效动作'
    const query = action.query.trim()
    if (!query || query.length > 40)
      return '无效检索词'
    if (seen.has(query))
      return '重复检索'
    seen.add(query)
    for (const note of notes) {
      if (note.title.includes(query))
        evidence.set(note.id, note)
    }
  }
  return '达到步数上限'
}

const result = run(hits => hits.length
  ? { type: 'answer', id: hits[0].id }
  : { type: 'search', query: '退订' })

console.log(result) // [N1] 开课前可以申请退订。
```

把最后的调用换成下面几行，观察哪一层拦下了错误：

```js
console.log(run(() => ({ type: 'answer', id: 'N1' }))) // 缺少依据
console.log(run(() => ({ type: 'search', query: '改签' }))) // 重复检索
console.log(run(() => ({ type: 'cancel' }))) // 无效动作
console.log(run(() => ({ type: 'search', query: '退订' }), 1)) // 达到步数上限
```

## 换成真实模型

把决策函数换成异步调用，给它原问题、允许的动作和本轮可见证据。按所用 SDK 的工具协议回传结果，并保留请求和结果之间的调用标识。模型负责提出动作，宿主负责校验结构、权限和用量，再决定是否执行。

示例中的步数限制挡不住单次请求一直不返回。接入网络后还要设置单次超时、整轮截止时间和取消信号。服务端若没有确认写入结果，不能把超时当成失败后直接重新提交。
