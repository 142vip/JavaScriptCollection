---
title: 连续子数组的最大和
permalink: /solo-algorithm/sword-point/find-greatest-sum.html
---

# 连续子数组的最大和

## 题目描述

输入一个长度为 n 的整型数组，数组中的一个或连续多个整数组成一个子数组，求所有子数组的和的最大值。

要求：时间复杂度 $O(n)$。

示例：

```text
输入：[1, -2, 3, 10, -4, 7, 2, -5]
返回值：18
```

示例说明：连续子数组 `[3, 10, -4, 7, 2]` 的和最大，为 18。

数据范围：1 ≤ n ≤ 2×10⁵，数组中元素满足 -100 ≤ val ≤ 100。

在线刷题：[牛客网](https://www.nowcoder.com/exam/oj/ta?tpId=13)

## 刷题思路

定义 `dp[i]` 为以第 i 个数结尾的连续子数组的最大和，则：

`dp[i] = max(dp[i - 1] + array[i], array[i])`

也就是「前面的一段如果还是正贡献就接上，否则从当前数重新开始」。只依赖前一项，所以用一个变量滚动即可，时间复杂度 $O(n)$，额外空间 $O(1)$。

这就是 Kadane 算法（Kadane's algorithm）。

## 代码实现

::: code-tabs#find-greatest-sum-of-sub-array
@tab TS
@[code ts](@algorithm/sword-point/ts/动态规划/FindGreatestSumOfSubArray.ts)

@tab JS
@[code js](@algorithm/sword-point/js/动态规划/FindGreatestSumOfSubArray.js)

@tab C
@[code c](@algorithm/sword-point/c/动态规划/FindGreatestSumOfSubArray.c)

@tab Java
@[code java](@algorithm/sword-point/java/动态规划/FindGreatestSumOfSubArray.java)
:::

## 一些建议

- 初始值要用 `array[0]`，不要用 0：数组全是负数时，初始为 0 会返回 0 而不是最大的负数
- 这题不必一上来就写 `dp` 数组，滚动变量更短，也更容易讲清楚
- 要求返回起止下标时，额外记录更新时的起点即可
