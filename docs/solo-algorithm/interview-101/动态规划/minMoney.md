---
title: BM70 兑换零钱(一)
permalink: /solo-algorithm/interview-101/minMoney.html
---

# BM70 兑换零钱(一)

## 题目描述

给定数组 arr，arr 中所有值都是正整数且无重复。每个值代表一种面值的货币，每种面值的货币可以使用任意张。再给定一个整数 aim，代表要找的钱数，求组成 aim 的最少货币数。如果无解，请返回 -1。

要求：空间复杂度 $O(n)$，时间复杂度 $O(n \times aim)$。

示例：

```text
输入：[1, 2, 5], 11
输出：3

输入：[5], 5
输出：1
```

在线刷题：[牛客网](https://www.nowcoder.com/exam/oj/ta?tpId=295)

## 刷题思路

定义 `dp[i]` 为凑出金额 i 所需的最少硬币数：

- `dp[0] = 0`，其余位置初始化为 `Infinity` 表示不可达
- 对每个金额 `i`，枚举所有面额 `coin`，如果 `coin <= i` 且 `dp[i - coin] + 1 < dp[i]`，就更新 `dp[i]`
- 最终 `dp[aim]` 仍是 `Infinity` 说明凑不出，返回 -1

## 代码实现

::: code-tabs#min-money
@tab TS
@[code ts](@algorithm/interview-101/ts/动态规划/MinMoney.ts)

@tab JS
@[code js](@algorithm/interview-101/js/动态规划/MinMoney.js)

@tab C
@[code c](@algorithm/interview-101/c/动态规划/MinMoney.c)

@tab Java
@[code java](@algorithm/interview-101/java/动态规划/MinMoney.java)
:::

## 一些建议

- 不可达状态用 `Infinity` 表示，别用某个大数，否则 `dp[i - coin] + 1` 会把不可达当成有效方案
- `aim = 0` 时直接返回 0
