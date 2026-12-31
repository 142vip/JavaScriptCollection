---
title: 两个栈实现队列
permalink: /solo-algorithm/sword-point/stack-to-queue.html
---

# 两个栈实现队列

## 题目描述

用两个栈来实现一个队列，完成队列的 `push`（尾部插入整数）和 `pop`（头部删除整数）操作。队列中的元素为整数类型，保证操作合法，即 `pop` 时队列内已有元素。

要求：存储 n 个元素的空间复杂度为 $O(n)$，插入与删除的时间复杂度都是 $O(1)$。

示例：

```text
输入：["PSH1", "PSH2", "POP", "POP"]
输出：1, 2
```

`PSH1` 表示把 1 插入队列尾部，`POP` 表示从队列头部删除一个元素。

在线刷题：[牛客网](https://www.nowcoder.com/practice/54275ddae22f475981afa2244dd448c6)

## 刷题思路

准备两个栈：`inStack` 负责入队，`outStack` 负责出队。入队时直接压入 `inStack`；出队时如果 `outStack` 为空，就把 `inStack` 的元素逐个弹出并压入 `outStack`，这样最早进入的元素就到了 `outStack` 栈顶，再弹出即可。

一次倒栈会把一批元素搬过去，之后连续的出队操作都不用再搬，均摊下来每次操作是 $O(1)$。

## 代码实现

::: code-tabs#stack-to-queue
@tab TS
@[code ts](@algorithm/sword-point/ts/栈队列堆/StackToQueue.ts)

@tab JS
@[code js](@algorithm/sword-point/js/栈队列堆/StackToQueue.js)

@tab C
@[code c](@algorithm/sword-point/c/栈队列堆/StackToQueue.c)

@tab Java
@[code java](@algorithm/sword-point/java/栈队列堆/StackToQueue.java)
:::

## 一些建议

- 只在 `outStack` 为空时倒栈，判断条件写反会导致元素顺序错乱
- 牛客原题用模块级 `push`/`pop` 函数，这里按类封装方便复用和加类型；要求全局函数时把两个栈放到模块顶部，函数体照搬即可
