---
title: BM20 数组中的逆序对
permalink: /solo-algorithm/interview-101/inversePairs.html
---

# BM20 数组中的逆序对

## 题目描述

在数组中的两个数字，如果前面一个数字大于后面的数字，则这两个数字组成一个逆序对。输入一个数组，求出这个数组中的逆序对的总数，结果对 1000000007 取模。

要求：空间复杂度 $O(n)$，时间复杂度 $O(n \log n)$。

示例：

```text
输入：[1, 2, 3, 4, 0]
输出：4
```

在线刷题：[牛客网](https://www.nowcoder.com/exam/oj/ta?tpId=295)

## 刷题思路

暴力两两比较是 $O(n^2)$，会超时。用归并排序统计：

- 递归把区间分成左右两半，分别排好序并统计各自内部的逆序对
- 合并时，如果 `nums[i] <= nums[j]`，直接放入辅助数组
- 如果 `nums[i] > nums[j]`，因为左半区间已经有序，`nums[i..mid]` 全都大于 `nums[j]`，一次就能累加 `mid - i + 1` 个逆序对

这样每个逆序对在合并阶段被恰好统计一次。

## 代码实现

::: code-tabs#inverse-pairs
@tab TS
@[code ts](@algorithm/interview-101/ts/二分查找/InversePairs.ts)

@tab JS
@[code js](@algorithm/interview-101/js/二分查找/InversePairs.js)

@tab C
@[code c](@algorithm/interview-101/c/二分查找/InversePairs.c)

@tab Java
@[code java](@algorithm/interview-101/java/二分查找/InversePairs.java)
:::

## 一些建议

- 合并时相等元素不算逆序对，判断要用 `<=`
- n = 10⁵ 时逆序对最多约 5×10⁹，不会超过 `Number.MAX_SAFE_INTEGER`，最后统一取模即可
- 与剑指 Offer 的「数组中的逆序对」是同一题，直接复用归并排序框架
