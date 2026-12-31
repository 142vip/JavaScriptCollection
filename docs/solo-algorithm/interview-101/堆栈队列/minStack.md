---
title: BM43 包含min函数的栈
permalink: /solo-algorithm/interview-101/minStack.html
---

# BM43 包含min函数的栈

## 题目描述

定义栈的数据结构，请在该类型中实现一个能够得到栈中所含最小元素的 `min` 函数，输入操作时保证 `pop`、`top`、`min` 操作不会在空栈上进行。

要求：`push`、`pop`、`top`、`getMin` 的时间复杂度均为 $O(1)$，空间复杂度 $O(n)$。

示例：

```text
输入：["push", "push", "push", "getMin", "pop", "top", "getMin"]
参数：[[-2], [0], [-3], [], [], [], []]
输出：[null, null, null, -3, null, 0, -2]
```

在线刷题：[牛客网](https://www.nowcoder.com/exam/oj/ta?tpId=295)

## 刷题思路

用两个栈，一个存数据，一个存「当前最小值」：

- 每次 `push` 时，把新元素和辅助栈栈顶比较，把更小的那个压入辅助栈
- 每次 `pop` 时，两个栈同时弹出，辅助栈栈顶始终对应当前数据栈的最小值
- `getMin` 直接返回辅助栈栈顶

## 代码实现

::: code-tabs#min-stack
@tab TS
@[code ts](@algorithm/interview-101/ts/堆栈队列/MinStack.ts)

@tab JS
@[code js](@algorithm/interview-101/js/堆栈队列/MinStack.js)

@tab C
@[code c](@algorithm/interview-101/c/堆栈队列/MinStack.c)

@tab Java
@[code java](@algorithm/interview-101/java/堆栈队列/MinStack.java)
:::

## 一些建议

- 辅助栈压的是「到目前为止的最小值」，不是新元素本身，弹出时才能自动回到次小值
- 辅助栈为空时第一个元素要特殊处理，直接作为最小值，不要硬编码一个最大值
