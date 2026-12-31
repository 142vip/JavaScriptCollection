---
title: BM15 删除有序链表中重复的元素-I
permalink: /solo-algorithm/interview-101/deleteDuplicates-one.html
---

# BM15 删除有序链表中重复的元素-I

## 题目描述

删除给出链表中的重复元素（链表是有序的），使链表中的所有元素都只出现一次。例如链表 `1 -> 1 -> 2`，返回 `1 -> 2`。

要求：空间复杂度 $O(1)$，时间复杂度 $O(n)$。

示例：

```text
输入：{1, 1, 2}
输出：{1, 2}
```

数据范围：0 ≤ n ≤ 100，链表中结点的值满足 |val| ≤ 100。

![BM15 删除有序链表中重复的元素-I示例](../images/deleteDuplicates-1.png)

在线刷题：[牛客网](https://www.nowcoder.com/share/jump/8484115461694841529345)

## 刷题思路

链表有序，重复元素一定相邻。用一个指针 `current` 从前往后遍历：

- `current.val === current.next.val`：跳过下一个结点，即 `current.next = current.next.next`
- 否则 `current = current.next`

只修改指针，空间 $O(1)$。

## 代码实现

::: code-tabs#delete-duplicates1
@tab TS
@[code ts](@algorithm/interview-101/ts/链表/DeleteDuplicates1.ts)

@tab JS
@[code js](@algorithm/interview-101/js/链表/DeleteDuplicates1.js)

@tab C
@[code c](@algorithm/interview-101/c/链表/DeleteDuplicates1.c)

@tab Java
@[code java](@algorithm/interview-101/java/链表/DeleteDuplicates1.java)
:::

## 一些建议

- 遇到重复时指针不要前进，后面可能还有相同的值，要停在原地把这一组跳完
- 与 BM16 的区别：这题保留重复值中的一个，BM16 一个都不留
