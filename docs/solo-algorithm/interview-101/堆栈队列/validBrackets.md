---
title: BM44 有效括号序列
permalink: /solo-algorithm/interview-101/validBrackets.html
---

# BM44 有效括号序列

## 题目描述

给出一个仅包含字符 `(`、`)`、`{`、`}`、`[`、`]` 的字符串，判断给出的字符串是否是合法的括号序列。括号必须以正确的顺序关闭，`(` 和 `)` 是同一类型括号。

要求：空间复杂度 $O(n)$，时间复杂度 $O(n)$。

示例：

```text
输入："[]"
输出：true

输入："([)]"
输出：false
```

在线刷题：[牛客网](https://www.nowcoder.com/exam/oj/ta?tpId=295)

## 刷题思路

用栈模拟括号的配对：

- 遇到左括号就入栈
- 遇到右括号就弹出栈顶元素，判断是否与当前右括号匹配
- 如果栈为空（没有左括号配对）或者类型不匹配，返回 `false`
- 遍历结束后栈必须为空，否则说明有左括号没有闭合

## 代码实现

::: code-tabs#valid-brackets
@tab TS
@[code ts](@algorithm/interview-101/ts/堆栈队列/ValidBrackets.ts)

@tab JS
@[code js](@algorithm/interview-101/js/堆栈队列/ValidBrackets.js)

@tab C
@[code c](@algorithm/interview-101/c/堆栈队列/ValidBrackets.c)

@tab Java
@[code java](@algorithm/interview-101/java/堆栈队列/ValidBrackets.java)
:::

## 一些建议

- 映射表存「右括号 → 左括号」，比较前先判空栈，避免 `undefined` 和映射值意外相等
- 最后一定要检查栈是否为空，否则 `"["`、`"([{"` 这类会漏判
