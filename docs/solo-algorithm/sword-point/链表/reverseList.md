---
title: 反转链表
permalink: /solo-algorithm/sword-point/reverse-list.html
---

# 反转链表

## 题目描述

输入一个链表，反转链表后，输出新链表的表头。

示例：

```text
输入：{1, 2, 3}
输出：{3, 2, 1}
```

数据范围：0 ≤ 链表长度 ≤ 1000。

在线刷题：[牛客网](https://www.nowcoder.com/exam/oj/ta?tpId=13)

## 刷题思路

用三个指针 `prev`、`current`、`next` 迭代：每次先用 `next` 记下当前结点的后继，把 `current.next` 指回 `prev`，然后 `prev` 和 `current` 一起前进。遍历结束时 `prev` 就是新头结点。

原地反转，空间复杂度 $O(1)$。

## 代码实现

::: code-tabs#reverse-list
@tab TS
@[code ts](@algorithm/sword-point/ts/链表/ReverseList.ts)

@tab JS
@[code js](@algorithm/sword-point/js/链表/ReverseList.js)

@tab C
@[code c](@algorithm/sword-point/c/链表/ReverseList.c)

@tab Java
@[code java](@algorithm/sword-point/java/链表/ReverseList.java)
:::

## 一些建议

- 先保存 `next`，再改 `current.next`，顺序反了就找不到后续结点
- 头结点的 `next` 最后自然是 `null`，不用手动处理
- 空链表时循环不执行，返回 `null`
