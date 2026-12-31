---
title: BM71 最长上升子序列(一)
permalink: /solo-algorithm/interview-101/longestIncreasingSubsequence.html
---

# BM71 最长上升子序列(一)

## 题目描述

给定一个长度为 n 的数组 arr，求它的最长严格上升子序列的长度。所谓子序列，指一个数组删掉部分元素后剩下的数组，不改变剩余元素的顺序。

要求：空间复杂度 $O(n)$，时间复杂度 $O(n \log n)$。

示例：

```text
输入：[6, 3, 1, 5, 2, 3, 7, 4, 2]
输出：4
```

在线刷题：[牛客网](https://www.nowcoder.com/exam/oj/ta?tpId=295)

## 刷题思路

使用贪心 + 二分查找维护 `tails` 数组：

- `tails[k]` 表示长度为 `k + 1` 的上升子序列末尾元素的最小值
- 遍历每个数字 `num`，在 `tails` 中二分查找第一个大于等于 `num` 的位置
- 用 `num` 替换该位置的值；如果找不到（即 `num` 比所有元素都大），就追加到末尾
- 最终 `tails.length` 就是最长上升子序列的长度

## 代码实现

::: code-tabs#longest-increasing-subsequence
@tab TS
@[code ts](@algorithm/interview-101/ts/动态规划/LongestIncreasingSubsequence.ts)

@tab JS
@[code js](@algorithm/interview-101/js/动态规划/LongestIncreasingSubsequence.js)

@tab C
@[code c](@algorithm/interview-101/c/动态规划/LongestIncreasingSubsequence.c)

@tab Java
@[code java](@algorithm/interview-101/java/动态规划/LongestIncreasingSubsequence.java)
:::

## 一些建议

- `tails` 数组不是真正的上升子序列，但每位保存对应长度的最小末尾值，且始终有序，可以二分
- 题目要求严格递增，二分找第一个 `>= num` 的位置，判断条件用 `tails[middle] < num`
