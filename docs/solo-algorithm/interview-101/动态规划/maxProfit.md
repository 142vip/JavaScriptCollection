---
title: BM80 买卖股票的最好时机(一)
permalink: /solo-algorithm/interview-101/maxProfit.html
---

# BM80 买卖股票的最好时机(一)

## 题目描述

假设你有一个数组 prices，长度为 n，其中 `prices[i]` 是某只股票在第 i 天的价格。你最多只能买入一次和卖出一次，并且卖出必须在买入之后，请计算你能获得的最大收益。如果亏损，返回 0。

要求：空间复杂度 $O(1)$，时间复杂度 $O(n)$。

示例：

```text
输入：[8, 9, 2, 5, 4, 7, 1]
输出：5

输入：[1]
输出：0
```

在线刷题：[牛客网](https://www.nowcoder.com/exam/oj/ta?tpId=295)

## 刷题思路

一次遍历，维护「到当前为止的最低价格」：

- `minPrice` 记录遍历到当前的最小值
- 对每个价格 `prices[i]`，当天卖出的最大利润是 `prices[i] - minPrice`
- 用 `max` 更新历史最大利润
- 遍历结束后 `max` 即为答案

## 代码实现

::: code-tabs#max-profit
@tab TS
@[code ts](@algorithm/interview-101/ts/动态规划/MaxProfit.ts)

@tab JS
@[code js](@algorithm/interview-101/js/动态规划/MaxProfit.js)

@tab C
@[code c](@algorithm/interview-101/c/动态规划/MaxProfit.c)

@tab Java
@[code java](@algorithm/interview-101/java/动态规划/MaxProfit.java)
:::

## 一些建议

- `max` 初始化为 0，价格一直跌时返回 0 而不是负数
- 先算利润再更新 `minPrice`，避免当天买当天卖这种无效交易
