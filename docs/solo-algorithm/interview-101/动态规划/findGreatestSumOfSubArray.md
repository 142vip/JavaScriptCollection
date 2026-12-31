---
title: BM72 连续子数组的最大和
permalink: /solo-algorithm/interview-101/findGreatestSumOfSubArray.html
---

# BM72 连续子数组的最大和

## 题目描述

输入一个长度为 n 的整型数组 array，数组中的一个或连续多个整数组成一个子数组。求所有子数组的和的最大值。

要求：空间复杂度 $O(1)$，时间复杂度 $O(n)$。

示例：

```text
输入：[1, -2, 3, 10, -4, 7, 2, -5]
输出：18

输入：[-2, -1]
输出：-1
```

在线刷题：[牛客网](https://www.nowcoder.com/exam/oj/ta?tpId=295)

## 刷题思路

经典的 Kadane 算法：

- 维护 `current` 表示以当前元素结尾的最大子数组和
- 对每个元素，要么接在前面的子数组后面（`current + array[i]`），要么从当前元素重新开始
- 状态转移：`current = Math.max(array[i], current + array[i])`
- 用 `max` 记录遍历过程中的最大值

## 代码实现

::: code-tabs#find-greatest-sum-of-sub-array
@tab TS
@[code ts](@algorithm/interview-101/ts/动态规划/FindGreatestSumOfSubArray.ts)

@tab JS
@[code js](@algorithm/interview-101/js/动态规划/FindGreatestSumOfSubArray.js)

@tab C
@[code c](@algorithm/interview-101/c/动态规划/FindGreatestSumOfSubArray.c)

@tab Java
@[code java](@algorithm/interview-101/java/动态规划/FindGreatestSumOfSubArray.java)
:::

## 一些建议

- `current` 和 `max` 都初始化为 `array[0]`，初始化成 0 在全是负数时会得到错误答案
- 整个数组都是负数时，答案就是最大的那个负数
