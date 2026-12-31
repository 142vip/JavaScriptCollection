---
title: BM42 用两个栈实现队列
permalink: /solo-algorithm/interview-101/twoStackQueue.html
---

# BM42 用两个栈实现队列

## 题目描述

请用两个栈实现一个队列，支持队列的 `push`、`pop`、`peek` 和 `empty` 操作。

队列遵循先进先出，而栈后进先出，需要用两个栈来颠倒顺序。

要求：`push`、`pop`、`peek`、`empty` 的时间复杂度均为 $O(1)$（均摊），空间复杂度 $O(n)$。

示例：

```text
输入：["push", "push", "peek", "pop", "empty"]，参数 [[1], [2], [], [], []]
输出：[null, null, 1, 1, false]
```

在线刷题：[牛客网](https://www.nowcoder.com/exam/oj/ta?tpId=295)

## 刷题思路

- 维护入栈 `inStack` 和出栈 `outStack`
- 入队直接压入 `inStack`
- 出队或取队头时，如果 `outStack` 为空，就把 `inStack` 的元素逐个弹出并压入 `outStack`，此时 `outStack` 的栈顶就是队头
- 再从 `outStack` 弹出或取栈顶

## 代码实现

::: code-tabs#two-stack-queue
@tab TS
@[code ts](@algorithm/interview-101/ts/堆栈队列/TwoStackQueue.ts)

@tab JS
@[code js](@algorithm/interview-101/js/堆栈队列/TwoStackQueue.js)

@tab C
@[code c](@algorithm/interview-101/c/堆栈队列/TwoStackQueue.c)

@tab Java
@[code java](@algorithm/interview-101/java/堆栈队列/TwoStackQueue.java)
:::

## 一些建议

- 只在 `outStack` 为空时才搬运元素，每次 `pop` 都搬一趟会把复杂度拖成 $O(n)$
- 均摊下来每个元素最多搬运一次，每次操作仍是 $O(1)$
