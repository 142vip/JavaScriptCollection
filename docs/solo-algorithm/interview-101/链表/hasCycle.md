---
title: BM6 判断链表中是否有环
permalink: /solo-algorithm/interview-101/hasCycle.html
---

# BM6 判断链表中是否有环

## 题目描述

判断给定的链表中是否有环。如果有环则返回 `true`，否则返回 `false`。

要求：空间复杂度 $O(1)$，时间复杂度 $O(n)$。

示例：

```text
输入：{3, 2, 0, -4}，尾部连接到第 2 个结点（值为 2）
输出：true
```

数据范围：0 ≤ 链表长度 ≤ 10000，结点的值满足 |val| ≤ 100000。

![BM6 判断链表中是否有环示例](../images/hasCycle.png)

在线刷题：[牛客网](https://www.nowcoder.com/share/jump/8484115461694589556195)

## 刷题思路

快慢指针：慢指针每次走一步，快指针每次走两步。如果链表有环，两个指针最终一定会在环内相遇；如果没有环，快指针会先走到 `null`。

这个过程和其他题里的快慢指针一样，只是这里快指针一次走两步。

## 代码实现

::: code-tabs#has-cycle
@tab TS
@[code ts](@algorithm/interview-101/ts/链表/HasCycle.ts)

@tab JS
@[code js](@algorithm/interview-101/js/链表/HasCycle.js)

@tab C
@[code c](@algorithm/interview-101/c/链表/HasCycle.c)

@tab Java
@[code java](@algorithm/interview-101/java/链表/HasCycle.java)
:::

## 一些建议

- 循环条件写 `fast !== null && fast.next !== null`，两个判空都要有，少一个在链尾会抛 `TypeError`
- 题目要求 $O(1)$ 空间，不要用 `Set` 记录访问过的结点
- 快指针走两步时不用判断 `fast.next.next`，下一轮循环的判空已经覆盖
