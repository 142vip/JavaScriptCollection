---
title: BM82 买卖股票的最好时机(三)
permalink: /solo-algorithm/interview-101/maxProfitIII.html
---

# BM82 买卖股票的最好时机(三)

## 题目描述

假设你有一个数组 prices，长度为 n，其中 `prices[i]` 是某只股票在第 i 天的价格。你最多可以完成两笔交易（买入并卖出算一笔），但同一时间最多只能持有一股（买入前必须先清空持仓），请计算你能获得的最大收益。

要求：空间复杂度 $O(n)$，时间复杂度 $O(n)$。

示例：

```text
输入：[8, 9, 2, 5, 4, 7, 1]
输出：6
```

在线刷题：[牛客网](https://www.nowcoder.com/exam/oj/ta?tpId=295)

## 刷题思路

把两次交易拆成一次在左、一次在右，预处理两侧的最大利润：

- `left[i]` 表示在 `0 ~ i` 天内完成一次交易能获得的最大利润
  - 从左到右遍历，维护最低买入价，`left[i] = Math.max(left[i - 1], prices[i] - minPrice)`
- `right[i]` 表示在 `i ~ n - 1` 天内完成一次交易能获得的最大利润
  - 从右到左遍历，维护最高卖出价，`right[i] = Math.max(right[i + 1], maxPrice - prices[i])`
- 枚举分界点 `i`，答案就是 `max(left[i] + right[i])`

## 代码实现

::: code-tabs#max-profit-i-i-i
@tab TS
@[code ts](@algorithm/interview-101/ts/动态规划/MaxProfitIII.ts)

@tab JS
@[code js](@algorithm/interview-101/js/动态规划/MaxProfitIII.js)

@tab C
@[code c](@algorithm/interview-101/c/动态规划/MaxProfitIII.c)

@tab Java
@[code java](@algorithm/interview-101/java/动态规划/MaxProfitIII.java)
:::

## 一些建议

- 两笔交易分界点允许「当天卖出又当天买入」，取 `left[i] + right[i]` 不会重复计算
- 只做一笔或不做时，`max` 初始值 0 也能兼容
- 也可以用 `dp[i][0..4]` 做，前缀后缀的写法更直观
