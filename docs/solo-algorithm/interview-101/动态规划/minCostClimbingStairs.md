---
title: BM64 最小花费爬楼梯
permalink: /solo-algorithm/interview-101/minCostClimbingStairs.html
---

# BM64 最小花费爬楼梯

## 题目描述

给定一个整数数组 cost，其中 `cost[i]` 是从楼梯第 i 个台阶向上爬需要支付的费用。一旦支付此费用，即可选择向上爬一个或者两个台阶。你可以选择从下标为 0 或下标为 1 的台阶开始爬楼梯，请计算并返回达到楼梯顶部的最低花费。

要求：空间复杂度 $O(1)$，时间复杂度 $O(n)$。

示例：

```text
输入：[2, 5, 20]
输出：5

输入：[1, 100, 1, 1, 1, 100, 1, 1, 100, 1]
输出：6
```

在线刷题：[牛客网](https://www.nowcoder.com/exam/oj/ta?tpId=295)

## 刷题思路

定义 `dp[i]` 为爬到第 i 个台阶的最小花费：

- 可以从第 `i - 1` 个台阶支付 `cost[i - 1]` 爬一步上来
- 也可以从第 `i - 2` 个台阶支付 `cost[i - 2]` 爬两步上来
- 状态转移：`dp[i] = Math.min(dp[i - 1] + cost[i - 1], dp[i - 2] + cost[i - 2])`
- 初始值 `dp[0] = dp[1] = 0`，最终答案是 `dp[n]`

用两个变量滚动保存 `dp[i - 2]` 和 `dp[i - 1]`，空间降到 $O(1)$。

## 代码实现

::: code-tabs#min-cost-climbing-stairs
@tab TS
@[code ts](@algorithm/interview-101/ts/动态规划/MinCostClimbingStairs.ts)

@tab JS
@[code js](@algorithm/interview-101/js/动态规划/MinCostClimbingStairs.js)

@tab C
@[code c](@algorithm/interview-101/c/动态规划/MinCostClimbingStairs.c)

@tab Java
@[code java](@algorithm/interview-101/java/动态规划/MinCostClimbingStairs.java)
:::

## 一些建议

- 楼梯顶部的下标是 n 而不是 `n - 1`，循环要算到 `i = n`（含）
- `dp[0]`、`dp[1]` 都为 0，因为可以直接从第 0 或第 1 个台阶开始，不用先付费
