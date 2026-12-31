---
title: 从尾到头打印链表
permalink: /solo-algorithm/sword-point/print-list.html
---

# 从尾到头打印链表

## 题目描述

输入一个链表的头结点，按链表从尾到头的顺序返回每个结点的值（用数组返回）。

例如输入 `{1, 2, 3}` 的链表，返回 `[3, 2, 1]`。

数据范围：0 ≤ 链表长度 ≤ 10000。

![从尾到头打印链表示例](../images/printListFromTailToHead.png)

在线刷题：[牛客网](https://www.nowcoder.com/practice/d0267f7f55b3412ba93bd35cfa8e8035)

## 刷题思路

从头遍历链表把结点值压入数组，最后反转数组。链表只能单向遍历，先收集再反转是最直接的思路。

也可以用辅助栈，或者递归到底后再 `push` 值，两者和反转数组效果相同。递归写法在链表很长时有栈溢出风险，数据量到 10000 时更推荐迭代。

## 代码实现

::: code-tabs#print-list-from-tail-to-head
@tab TS
@[code ts](@algorithm/sword-point/ts/链表/PrintListFromTailToHead.ts)

@tab JS
@[code js](@algorithm/sword-point/js/链表/PrintListFromTailToHead.js)

@tab C
@[code c](@algorithm/sword-point/c/链表/PrintListFromTailToHead.c)

@tab Java
@[code java](@algorithm/sword-point/java/链表/PrintListFromTailToHead.java)
:::

## 一些建议

- 返回结点值的数组，不是结点数组
- 空链表返回 `[]`，不要返回 `null`
- `reverse()` 只作用于新建的数组，不影响原链表
