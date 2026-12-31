---
title: BM14 链表的奇偶重排
permalink: /solo-algorithm/interview-101/oddEventList.html
---

# BM14 链表的奇偶重排

## 题目描述

给定一个单链表，请设定一个函数，将链表的奇数位结点和偶数位结点分别排在一起。排列后，所有奇数位结点在前，所有偶数位结点在后，奇数位中结点的相对顺序、偶数位中结点的相对顺序都与原链表一致。

注意：这里的奇偶是按结点位置（从 1 开始编号）划分的，不是按结点值。

要求：空间复杂度 $O(1)$，时间复杂度 $O(n)$。

示例：

```text
输入：{2, 1, 3, 5, 6, 4, 7}
输出：{2, 3, 6, 7, 1, 5, 4}
```

数据范围：0 ≤ n ≤ 10⁵，结点值的绝对值 |val| ≤ 1000。

![BM14 链表的奇偶重排示例](../images/oddEvenList.png)

在线刷题：[牛客网](https://www.nowcoder.com/share/jump/8484115461694841372669)

## 刷题思路

用两个指针 `odd`、`even` 分别沿着奇数位和偶数位前进，把奇数位结点串成一条链表、偶数位结点串成另一条，最后把偶数链表接在奇数链表末尾。

指针移动时每次跳过相邻的结点，原地调整指针，不需要额外空间。

## 代码实现

::: code-tabs#odd-even-list
@tab TS
@[code ts](@algorithm/interview-101/ts/链表/OddEvenList.ts)

@tab JS
@[code js](@algorithm/interview-101/js/链表/OddEvenList.js)

@tab C
@[code c](@algorithm/interview-101/c/链表/OddEvenList.c)

@tab Java
@[code java](@algorithm/interview-101/java/链表/OddEvenList.java)
:::

## 一些建议

- 题目的奇偶指位置，不是按值 `val % 2` 判断
- 循环条件要同时判断 `even` 和 `even.next`，奇数长度时在末尾不会访问 `null.next`
- 记下偶数链表头 `evenHead`，最后用它把两段接起来
