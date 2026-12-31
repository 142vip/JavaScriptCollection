---
title: 买卖股票的最好时机
permalink: /solo-algorithm/sword-point/max-profit.html
---

# 买卖股票的最好时机

## 题目描述

假设你有一个数组 `prices`，它的第 i 个元素是一支给定股票第 i 天的价格。如果你最多只允许完成一笔交易（即买入和卖出一支股票一次），设计一个算法来计算你所能获取的最大利润。

注意：你不能在买入股票前卖出股票。如果无法获取利润，返回 0。

示例：

```text
输入：[8, 9, 2, 5, 4, 7, 1]
返回值：5
```

示例说明：在第 3 天（价格为 2）买入，在第 6 天（价格为 7）卖出，最大利润为 5。

数据范围：0 ≤ n ≤ 10⁵，0 ≤ prices[i] ≤ 10⁴。

在线刷题：[牛客网](https://www.nowcoder.com/exam/oj/ta?tpId=13)

## 刷题思路

利润等于「某天的卖出价」减去「之前某天的最低价」，所以一次遍历即可：

- 维护到当前为止出现过的最低价 `minPrice`
- 用当前价格减去 `minPrice` 更新最大利润
- 当前价格更低时更新 `minPrice`

先更新利润再更新最低价，保证不会出现「当天买当天卖」。

## 代码实现

::: code-tabs#max-profit
@tab TS
@[code ts](@algorithm/sword-point/ts/贪心思想/MaxProfit.ts)

@tab JS
@[code js](@algorithm/sword-point/js/贪心思想/MaxProfit.js)

@tab C
@[code c](@algorithm/sword-point/c/贪心思想/MaxProfit.c)

@tab Java
@[code java](@algorithm/sword-point/java/贪心思想/MaxProfit.java)
:::

## 一些建议

- 初始最低价用 `Infinity` 或 `prices[0]` 都行，前者在空数组时直接返回 0，不用额外判空
- 只允许一次交易，不要写成累加所有上涨区间的「多次交易」版本，那是另一道题
- 要返回买入卖出日期时，额外记录两个下标，更新最低价时顺带记下
