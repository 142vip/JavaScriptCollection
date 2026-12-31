---
title: 链表中倒数第K个结点
permalink: /solo-algorithm/sword-point/find-k-node.html
---

# 链表中倒数第K个结点

## 题目描述

输入一个链表，输出该链表中倒数第 k 个结点。如果链表为空或 k 大于链表长度，返回 `null`。

示例：

```text
输入：{1, 2, 3, 4, 5}, 2
输出：{4, 5}（结点 4）
```

数据范围：0 ≤ 链表长度 ≤ 1000，0 ≤ k ≤ 1000。

在线刷题：[牛客网](https://www.nowcoder.com/exam/oj/ta?tpId=13)

## 刷题思路

快慢指针：快指针先走 k 步，然后快慢指针一起走，快指针走到末尾时慢指针正好指向倒数第 k 个结点。

快指针先走的过程中如果遇到 `null`，说明 k 大于链表长度，直接返回 `null`。

## 代码实现

::: code-tabs#find-kth-to-tail
@tab TS
@[code ts](@algorithm/sword-point/ts/链表/FindKthToTail.ts)

@tab JS
@[code js](@algorithm/sword-point/js/链表/FindKthToTail.js)

@tab C
@[code c](@algorithm/sword-point/c/链表/FindKthToTail.c)

@tab Java
@[code java](@algorithm/sword-point/java/链表/FindKthToTail.java)
:::

## 一些建议

- k 为 0 或负数返回 `null`，不能只判断链表是否为空
- 快指针每步都要判空，`k > 长度` 时会抛 `TypeError`
- 要返回值而不是结点时，把返回处改成 `slow.val`；牛客本题要求返回结点
