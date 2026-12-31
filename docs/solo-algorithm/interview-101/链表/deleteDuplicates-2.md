---
title: BM16 删除有序链表中重复的元素-II
permalink: /solo-algorithm/interview-101/deleteDuplicates-two.html
---

# BM16 删除有序链表中重复的元素-II

## 题目描述

给出一个升序排序的链表，删除链表中的所有重复出现的元素，只保留原链表中只出现一次的元素。

要求：空间复杂度 $O(1)$，时间复杂度 $O(n)$。

示例：

```text
输入：{1, 2, 2, 3, 3, 4}
输出：{1, 4}
```

数据范围：0 ≤ n ≤ 10⁵，结点的值满足 |val| ≤ 10⁵。

![BM16 删除有序链表中重复的元素-II示例](../images/deleteDuplicates-2.png)

在线刷题：[牛客网](https://www.nowcoder.com/share/jump/8484115461694841743148)

## 刷题思路

用哨兵结点 `dummy` 指向 `head`，`prev` 指向最后一个确定保留的结点，`current` 遍历链表：

- 如果 `current` 和 `current.next` 值相同，记录该值并把所有等于它的结点跳过，然后让 `prev.next` 指向第一个不同的结点
- 否则 `current` 是唯一出现的，`prev` 和 `current` 都后移

因为可能删除头结点，哨兵结点是必需的。

## 代码实现

::: code-tabs#delete-duplicates2
@tab TS
@[code ts](@algorithm/interview-101/ts/链表/DeleteDuplicates2.ts)

@tab JS
@[code js](@algorithm/interview-101/js/链表/DeleteDuplicates2.js)

@tab C
@[code c](@algorithm/interview-101/c/链表/DeleteDuplicates2.c)

@tab Java
@[code java](@algorithm/interview-101/java/链表/DeleteDuplicates2.java)
:::

## 一些建议

- 重复的结点一个都不留，所以不能只跳一个，要先用 `while` 把整段相同值的结点跳完，再改 `prev.next`
- `prev` 只在确认当前结点唯一时才移动，提前移动会删错
- 哨兵结点的值随意，最后返回 `dummy.next`
