---
title: BM79 打家劫舍(二)
permalink: /solo-algorithm/interview-101/robII.html
---

# BM79 打家劫舍(二)

## 题目描述

你是一个经验丰富的小偷，准备偷沿湖的一排房间，每个房间都存有一定的现金，不幸的是这些房间首尾相连形成了一个环。不能同时偷相邻两个房间，否则会被警察抓住。求能偷到的最高总金额。

要求：空间复杂度 $O(1)$，时间复杂度 $O(n)$。

示例：

```text
输入：[1, 2, 3, 4]
输出：6

输入：[2, 3, 2]
输出：3
```

在线刷题：[牛客网](https://www.nowcoder.com/exam/oj/ta?tpId=295)

## 刷题思路

环形的难点在于第一个房间和最后一个房间相邻，不能同时偷。分两种情况讨论：

- 偷了第一个房间，则不能偷最后一个房间：只考虑 `nums[0 .. n - 2]`
- 没偷第一个房间：只考虑 `nums[1 .. n - 1]`
- 两种情况分别用「线性打家劫舍」求解，取最大值

## 代码实现

::: code-tabs#rob-i-i
@tab TS
@[code ts](@algorithm/interview-101/ts/动态规划/RobII.ts)

@tab JS
@[code js](@algorithm/interview-101/js/动态规划/RobII.js)

@tab C
@[code c](@algorithm/interview-101/c/动态规划/RobII.c)

@tab Java
@[code java](@algorithm/interview-101/java/动态规划/RobII.java)
:::

## 一些建议

- 环形拆成两个线性区间是通用思路，两段区间的边界别写重
- 长度只有 1 时直接返回该房间金额，否则两段区间会变成空数组
