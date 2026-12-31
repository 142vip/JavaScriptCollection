---
title: BM9 删除链表的倒数第n个节点
permalink: /solo-algorithm/interview-101/removeNthFromEnd.html
---

# BM9 删除链表的倒数第n个节点

## 题目描述

给定一个链表，删除链表的倒数第 n 个结点并返回链表的头结点。

要求：空间复杂度 $O(1)$，时间复杂度 $O(n)$。

示例：

```text
输入：{1, 2, 3, 4, 5}, 2
输出：{1, 2, 3, 5}
```

数据范围：0 ≤ 链表长度 ≤ 100，1 ≤ n ≤ 链表长度。

![BM9 删除链表的倒数第n个节点示例](../images/removeNthFromEnd.png)

在线刷题：[牛客网](https://www.nowcoder.com/share/jump/8484115461694594387319)

## 刷题思路

用哨兵结点 `dummy` 指向 `head`，再定义快慢指针都从 `dummy` 出发：

- 快指针先走 n 步
- 快慢指针同步走，直到快指针到达最后一个结点
- 此时慢指针正好停在待删除结点的前驱，执行 `slow.next = slow.next.next`

最后返回 `dummy.next`。

## 代码实现

::: code-tabs#remove-nth-from-end
@tab TS
@[code ts](@algorithm/interview-101/ts/链表/RemoveNthFromEnd.ts)

@tab JS
@[code js](@algorithm/interview-101/js/链表/RemoveNthFromEnd.js)

@tab C
@[code c](@algorithm/interview-101/c/链表/RemoveNthFromEnd.c)

@tab Java
@[code java](@algorithm/interview-101/java/链表/RemoveNthFromEnd.java)
:::

## 一些建议

- 用哨兵结点后不用单独处理删除头结点的情况
- 快指针从 `dummy` 出发，最终停在待删结点的前驱，和「返回倒数第 k 个结点」的边界差一步
- 题目保证 n 不超过链表长度
