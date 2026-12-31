---
title: BM4 合并两个排序的链表
permalink: /solo-algorithm/interview-101/merge.html
---

# BM4 合并两个排序的链表

## 题目描述

输入两个递增排序的链表，合并这两个链表并使新链表中的结点仍然是按递增排序的，返回合并后的链表头结点。

要求：空间复杂度 $O(1)$，时间复杂度 $O(n)$。

示例：

```text
输入：{1, 3, 5}, {2, 4, 6}
输出：{1, 2, 3, 4, 5, 6}
```

数据范围：0 ≤ 链表长度 ≤ 1000。

![BM4 合并两个排序的链表示例](../images/merge.png)

在线刷题：[牛客网](https://www.nowcoder.com/share/jump/8484115461694574392596)

## 刷题思路

创建一个哨兵结点 `dummy` 指向结果链表，用指针 `current` 挨个比较两个链表的当前结点，把较小者接到 `current` 后面并移动对应指针。某个链表走完后，把另一个链表剩余部分整段接上。

和剑指 Offer 里的「合并两个排序的链表」是同一道题，做法完全一样。

## 代码实现

::: code-tabs#merge
@tab TS
@[code ts](@algorithm/interview-101/ts/链表/Merge.ts)

@tab JS
@[code js](@algorithm/interview-101/js/链表/Merge.js)

@tab C
@[code c](@algorithm/interview-101/c/链表/Merge.c)

@tab Java
@[code java](@algorithm/interview-101/java/链表/Merge.java)
:::

## 一些建议

- 题目要求 $O(1)$ 空间，直接串接原结点，不要新建结点拷贝值
- 用哨兵结点可以省掉「结果为空」和「头结点变化」两个特判
- 比较用 `<=`，相等时先取第一个链表的结点
