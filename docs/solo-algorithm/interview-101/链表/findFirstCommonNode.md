---
title: BM10 两个链表的第一个公共结点
permalink: /solo-algorithm/interview-101/findFirstCommonNode.html
---

# BM10 两个链表的第一个公共结点

## 题目描述

输入两个无环的单链表，找出它们的第一个公共结点，如果没有公共结点则返回空。

要求：空间复杂度 $O(1)$，时间复杂度 $O(n)$。

示例：

```text
输入：{1, 2, 3}, {4, 5}, {6, 7}
输出：{6, 7}
```

示例中前两段分别是两个链表的非公共部分，第三段是公共部分，组装后两个链表在值为 6 的结点处相交。

数据范围：n ≤ 1000。

![BM10 两个链表的第一个公共结点示例](../images/findFirstCommonNode.png)

在线刷题：[牛客网](https://www.nowcoder.com/exam/oj/ta?tpId=295)

## 刷题思路

两个指针分别从两个链表头出发，走到末尾后跳到另一个链表头继续走。两个指针都走完 `A 的长度 + B 的长度` 步，如果相交，它们会在第一个公共结点相遇；不相交时最后同时变成 `null`，循环结束返回 `null`。

## 代码实现

::: code-tabs#find-first-common-node
@tab TS
@[code ts](@algorithm/interview-101/ts/链表/FindFirstCommonNode.ts)

@tab JS
@[code js](@algorithm/interview-101/js/链表/FindFirstCommonNode.js)

@tab C
@[code c](@algorithm/interview-101/c/链表/FindFirstCommonNode.c)

@tab Java
@[code java](@algorithm/interview-101/java/链表/FindFirstCommonNode.java)
:::

## 一些建议

- 交换头结点后两指针走的总步数相同，不会死循环
- 与剑指 Offer 的「两个链表的第一个公共结点」是同一题，牛客函数签名只有 `pHead1` 和 `pHead2`
- 先求长度差的写法也可以，双指针版本更短
