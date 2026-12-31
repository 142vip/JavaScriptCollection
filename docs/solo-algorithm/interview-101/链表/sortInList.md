---
title: BM12 单链表的排序
permalink: /solo-algorithm/interview-101/sortInList.html
---

# BM12 单链表的排序

## 题目描述

给定一个结点数为 n 的无序单链表，按其升序排序。

要求：空间复杂度 $O(n)$，时间复杂度 $O(n \log n)$。

示例：

```text
输入：{1, 3, 2, 4, 5}
输出：{1, 2, 3, 4, 5}
```

数据范围：0 ≤ n ≤ 10⁵。

![BM12 单链表的排序示例](../images/sortInList.png)

在线刷题：[牛客网](https://www.nowcoder.com/share/jump/8484115461694840715099)

## 刷题思路

链表不能随机访问，适合用归并排序：

- 用快慢指针找到链表中点，把链表断成两半
- 递归排序左右两部分
- 合并两个有序链表

递归深度 $\log n$，每层合并 $O(n)$，总时间复杂度 $O(n \log n)$。

## 代码实现

::: code-tabs#sort-in-list
@tab TS
@[code ts](@algorithm/interview-101/ts/链表/SortInList.ts)

@tab JS
@[code js](@algorithm/interview-101/js/链表/SortInList.js)

@tab C
@[code c](@algorithm/interview-101/c/链表/SortInList.c)

@tab Java
@[code java](@algorithm/interview-101/java/链表/SortInList.java)
:::

## 一些建议

- 题目要求 $O(n \log n)$，把值拷进数组排序再重建链表会多占空间，面试可能追问原地排序，归并更稳妥
- 拆分后要把 `slow.next` 置为 `null`，否则两段还连着，递归无法结束
- 拆分和合并都复用了前面的链表基础操作
