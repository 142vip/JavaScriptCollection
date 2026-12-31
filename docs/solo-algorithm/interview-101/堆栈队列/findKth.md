---
title: BM47 寻找第K大
permalink: /solo-algorithm/interview-101/findKth.html
---

# BM47 寻找第K大

## 题目描述

有一个整数数组，请你根据快速排序的思路，找出数组中第 K 大的数。给定整数数组 a 和它的长度 n 以及整数 K，请返回第 K 大的数，保证答案存在。

要求：空间复杂度 $O(n)$，时间复杂度 $O(n)$。

示例：

```text
输入：[1, 3, 5, 2, 2], 5, 3
输出：2
```

在线刷题：[牛客网](https://www.nowcoder.com/exam/oj/ta?tpId=295)

## 刷题思路

「第 K 大」等价于升序排序后下标为 `n - K` 的元素，用快速选择（快排的划分过程）定位：

- 每次选区间最后一个元素作为基准，把区间划分为「比基准小」和「大于等于基准」两部分
- 基准最终落在 `pivotIndex`，如果正好是 `n - K`，直接返回
- 如果 `pivotIndex` 偏小，目标在右半区间；偏大则在左半区间
- 每次只递归/迭代其中一侧，平均时间复杂度 $O(n)$

## 代码实现

::: code-tabs#find-kth
@tab TS
@[code ts](@algorithm/interview-101/ts/堆栈队列/FindKth.ts)

@tab JS
@[code js](@algorithm/interview-101/js/堆栈队列/FindKth.js)

@tab C
@[code c](@algorithm/interview-101/c/堆栈队列/FindKth.c)

@tab Java
@[code java](@algorithm/interview-101/java/堆栈队列/FindKth.java)
:::

## 一些建议

- 目标下标是 `n - K`，不是 `K`，这是第 K 大和第 K 小的区别
- 先 `slice` 复制一份，避免修改调用方原数组
- 快选最坏情况会退化到 $O(n^2)$（数组有序且基准固定），面试可以补充随机基准或三数取中
