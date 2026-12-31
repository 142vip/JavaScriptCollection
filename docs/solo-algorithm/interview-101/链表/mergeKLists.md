---
title: BM5 合并k个已排序的链表
permalink: /solo-algorithm/interview-101/mergeList.html
---

# BM5 合并k个已排序的链表

## 题目描述

合并 k 个升序的链表并使其成为一个升序链表，返回合并后的链表。将 k 个链表所有结点进行合并，即使 k 为 0 或 1 的情况也需正确处理。

要求：空间复杂度 $O(n)$，时间复杂度 $O(n \log k)$。

示例：

```text
输入：[{1, 2, 3}, {4, 5}, {6, 7}]
输出：{1, 2, 3, 4, 5, 6, 7}
```

数据范围：0 ≤ k ≤ 100000，0 ≤ 链表长度 ≤ 1000。

![BM5 合并k个已排序的链表示例](../images/mergeLists.png)

在线刷题：[牛客网](https://www.nowcoder.com/share/jump/8484115461694589240005)

## 刷题思路

两两合并，逐层折半：第一轮合并第 1、2 个链表，第 3、4 个链表……第二轮再合并第一轮的结果，直到只剩一个链表。

每个结点每轮最多被访问一次，共 log k 轮，所以时间复杂度 $O(n \log k)$。两两合并复用「合并两个排序的链表」的逻辑即可。

## 代码实现

::: code-tabs#merge-k-lists
@tab TS
@[code ts](@algorithm/interview-101/ts/链表/MergeKLists.ts)

@tab JS
@[code js](@algorithm/interview-101/js/链表/MergeKLists.js)

@tab C
@[code c](@algorithm/interview-101/c/链表/MergeKLists.c)

@tab Java
@[code java](@algorithm/interview-101/java/链表/MergeKLists.java)
:::

## 一些建议

- 依次把前 i 个的合并结果和第 i + 1 个合并是 $O(nk)$，k 大时会超时
- 折半合并和小顶堆是两种标准做法，折半不需要额外数据结构，代码更少
- 注意空数组、只含 `null` 的数组，最后确认返回 `null` 而不是 `undefined`
