---
title: BM81 买卖股票的最好时机(二)
permalink: /solo-algorithm/interview-101/maxProfitII.html
---

# BM81 买卖股票的最好时机(二)

## 题目描述

假设你有一个数组 prices，长度为 n，其中 `prices[i]` 是某只股票在第 i 天的价格。你可以多次买入和卖出这只股票，但任何时候最多只能持有一股（买入前必须先清空持仓），请计算你能获得的最大收益。

要求：空间复杂度 $O(1)$，时间复杂度 $O(n)$。

示例：

```text
输入：[1, 4, 2]
输出：3

输入：[2, 4, 1]
输出：2
```

在线刷题：[牛客网](https://www.nowcoder.com/exam/oj/ta?tpId=295)

## 刷题思路

因为可以无限次交易，只要第二天价格比第一天高就可以卖掉再买：

- 遍历数组，计算相邻两天的差价 `prices[i] - prices[i - 1]`
- 差价为正当作一次交易利润，累加到结果
- 差价为负直接跳过

本质是把所有上升区间都吃满，等价于把连续上涨段合并成一次买卖。

## 代码实现

::: code-tabs#max-profit-i-i
@tab TS
@[code ts](@algorithm/interview-101/ts/动态规划/MaxProfitII.ts)

@tab JS
@[code js](@algorithm/interview-101/js/动态规划/MaxProfitII.js)

@tab C
@[code c](@algorithm/interview-101/c/动态规划/MaxProfitII.c)

@tab Java
@[code java](@algorithm/interview-101/java/动态规划/MaxProfitII.java)
:::

## 一些建议

- 只要今天比昨天贵，就等价于昨天买今天卖，连续上涨的差价之和就是区间总涨幅
- 空数组或单元素数组会自然返回 0
