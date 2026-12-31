---
title: 删除链表中重复的结点
permalink: /solo-algorithm/sword-point/delete-duplicate-node.html
---

# 删除链表中重复的结点

## 题目描述

在一个排序的链表中，存在重复的结点，请删除该链表中重复的结点，重复的结点不保留，返回链表头指针。

例如链表 `1 -> 2 -> 3 -> 3 -> 4 -> 4 -> 5` 处理后为 `1 -> 2 -> 5`。

数据范围：链表长度不超过 1000，结点值在 0 ~ 1000 之间。

在线刷题：[牛客网](https://www.nowcoder.com/exam/oj/ta?tpId=13)

## 刷题思路

由于链表有序，相同的结点一定相邻。用哨兵结点接在原头结点前面，`prev` 指向当前已确定保留的末尾，`current` 用于扫描。

遇到 `current` 和 `current.next` 值相同时，用循环跳过所有相同值的结点，把 `prev.next` 指向第一个不同的结点；不相同时 `prev` 前进，`current` 也前进。

## 代码实现

::: code-tabs#delete-duplication
@tab TS
@[code ts](@algorithm/sword-point/ts/链表/DeleteDuplication.ts)

@tab JS
@[code js](@algorithm/sword-point/js/链表/DeleteDuplication.js)

@tab C
@[code c](@algorithm/sword-point/c/链表/DeleteDuplication.c)

@tab Java
@[code java](@algorithm/sword-point/java/链表/DeleteDuplication.java)
:::

## 一些建议

- 题目要求重复的结点不保留，不是常见的去重留一个，语义别搞反
- 哨兵结点用来处理头结点本身重复的情况，比如 `1 -> 1 -> 2`，直接用原头结点会丢父结点指针
- 删完链表为空也是合法结果，返回 `null`
