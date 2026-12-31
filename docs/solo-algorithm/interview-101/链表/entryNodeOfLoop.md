---
title: BM7 链表中环的入口结点
permalink: /solo-algorithm/interview-101/entryNodeOfLoop.html
---

# BM7 链表中环的入口结点

## 题目描述

给一个长度为 n 的链表，若其中包含环，请找出该链表的环的入口结点，否则返回 `null`。

要求：空间复杂度 $O(1)$，时间复杂度 $O(n)$。

示例：

```text
输入：{1, 2, 3, 4}，尾结点指向第 2 个结点（值为 2）
返回值：值为 2 的结点
```

数据范围：1 ≤ n ≤ 10000。

![BM7 链表中环的入口结点示例](../images/entryNodeOfLoop.png)

在线刷题：[牛客网](https://www.nowcoder.com/share/jump/8484115461694593953358)

## 刷题思路

先用快慢指针判断是否有环，两个指针相遇后，让一个指针回到头结点，然后两个指针每次各走一步，再次相遇的位置就是环的入口。

原理：设头到入口的距离为 a，入口到相遇点为 b，相遇点绕回入口为 c，则快指针走了 `a + b + (b + c) * k`，慢指针走了 `a + b`，由 2 倍关系可推出 `a = c + (b + c) * (k - 1)`，所以从头和相遇点同步走会在入口相遇。

## 代码实现

::: code-tabs#entry-node-of-loop
@tab TS
@[code ts](@algorithm/interview-101/ts/链表/EntryNodeOfLoop.ts)

@tab JS
@[code js](@algorithm/interview-101/js/链表/EntryNodeOfLoop.js)

@tab C
@[code c](@algorithm/interview-101/c/链表/EntryNodeOfLoop.c)

@tab Java
@[code java](@algorithm/interview-101/java/链表/EntryNodeOfLoop.java)
:::

## 一些建议

- 相遇后不要再接着快慢指针走，要把其中一个放回头结点、两个都一次走一步，才能找到入口
- 流程可以拆成「先判环、再找入口」两个循环，不需要额外空间
- 找不到时返回 `null`，不要返回 `false` 或 `-1`
