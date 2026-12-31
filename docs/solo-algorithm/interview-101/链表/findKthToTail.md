---
title: BM8 链表中倒数最后k个结点
permalink: /solo-algorithm/interview-101/findKthToTail.html
---

# BM8 链表中倒数最后k个结点

## 题目描述

输入一个长度为 n 的链表，设链表中的结点的值为 ai，返回该链表中倒数第 k 个结点。如果该链表长度小于 k，请返回一个长度为 0 的链表（即 `null`）。

要求：空间复杂度 $O(n)$，时间复杂度 $O(n)$。

示例：

```text
输入：{1, 2, 3, 4, 5}, 2
输出：{4, 5}
```

数据范围：0 ≤ n ≤ 10⁵，0 ≤ k ≤ 10⁵，0 ≤ ai ≤ 10⁹。

![BM8 链表中倒数最后k个结点示例](../images/findKthToTail.png)

在线刷题：[牛客网](https://www.nowcoder.com/share/jump/8484115461694594062276)

## 刷题思路

快慢指针：快指针先走 k 步，然后快慢指针同步走，快指针走到末尾时慢指针正好指向倒数第 k 个结点。

快指针先走的过程中遇到 `null`，说明链表长度不足 k，直接返回 `null`。

## 代码实现

::: code-tabs#find-kth-to-tail
@tab TS
@[code ts](@algorithm/interview-101/ts/链表/FindKthToTail.ts)

@tab JS
@[code js](@algorithm/interview-101/js/链表/FindKthToTail.js)

@tab C
@[code c](@algorithm/interview-101/c/链表/FindKthToTail.c)

@tab Java
@[code java](@algorithm/interview-101/java/链表/FindKthToTail.java)
:::

## 一些建议

- k = 0 时题目要求返回空，循环前先判断 `k <= 0`
- 快指针前进每一步都要判空，否则 `k > 链表长度` 时访问 `null.next` 会抛错
- 题目要求返回结点，不是结点值
