---
title: BM78 打家劫舍(一)
permalink: /solo-algorithm/interview-101/rob.html
---

# BM78 打家劫舍(一)

## 题目描述

你是一个经验丰富的小偷，准备偷沿街的一排房间，每个房间都存有一定的现金。不能同时偷相邻两个房间，否则会被警察抓住。给定一个长度为 n 的数组 nums，表示每个房间的现金数，求能够偷窃到的最高总金额。

要求：空间复杂度 $O(1)$，时间复杂度 $O(n)$。

示例：

```text
输入：[1, 2, 3, 4]
输出：6

输入：[2, 7, 9, 3, 1]
输出：12
```

在线刷题：[牛客网](https://www.nowcoder.com/exam/oj/ta?tpId=295)

## 刷题思路

定义 `dp[i]` 为偷前 i 个房间能获得的最大金额：

- 不偷第 i 个房间：`dp[i - 1]`
- 偷第 i 个房间：`dp[i - 2] + nums[i - 1]`
- 状态转移：`dp[i] = Math.max(dp[i - 1], dp[i - 2] + nums[i - 1])`
- 用 `previous` 和 `current` 滚动保存前两项，空间降到 $O(1)$

## 代码实现

::: code-tabs#rob
@tab TS
@[code ts](@algorithm/interview-101/ts/动态规划/Rob.ts)

@tab JS
@[code js](@algorithm/interview-101/js/动态规划/Rob.js)

@tab C
@[code c](@algorithm/interview-101/c/动态规划/Rob.c)

@tab Java
@[code java](@algorithm/interview-101/java/动态规划/Rob.java)
:::

## 一些建议

- 滚动变量更新顺序：先算 `next`，再赋值 `previous = current`、`current = next`
- 空数组返回 0，只有一个房间时返回该房间金额
