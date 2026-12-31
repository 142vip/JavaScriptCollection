---
title: 两个链表的第一个公共结点
permalink: /solo-algorithm/sword-point/find-1st-common-node.html
---

# 两个链表的第一个公共结点

## 题目描述

输入两个无环的单链表，找出它们的第一个公共结点；如果不存在公共结点，返回 `null`。

示例：链表 A 为 `1 -> 2 -> 3`，链表 B 为 `4 -> 5`，两者在结点 `3` 处相交（即 B 的尾结点指向 A 的结点 3），返回该公共结点。

要求：空间复杂度 $O(1)$，时间复杂度 $O(n)$。

在线刷题：[牛客网](https://www.nowcoder.com/exam/oj/ta?tpId=13)

## 刷题思路

用两个指针分别从头遍历两个链表，走到末尾后跳到另一个链表的头结点继续走。两个指针都会走完 `A 的长度 + B 的长度` 步，如果链表相交，它们一定会在第一个公共结点相遇；不相交时最后都会同时变成 `null`，循环自然结束。

这样不需要求链表长度差，也符合 $O(1)$ 空间的要求。

## 代码实现

::: code-tabs#find-first-common-node
@tab TS
@[code ts](@algorithm/sword-point/ts/链表/FindFirstCommonNode.ts)

@tab JS
@[code js](@algorithm/sword-point/js/链表/FindFirstCommonNode.js)

@tab C
@[code c](@algorithm/sword-point/c/链表/FindFirstCommonNode.c)

@tab Java
@[code java](@algorithm/sword-point/java/链表/FindFirstCommonNode.java)
:::

## 一些建议

- 交换头结点后两指针走的总步数相同，不会死循环，不需要额外计数
- 先求长度差再对齐也能做，代码更长
- 题目给的是无环链表，循环条件不用处理环
