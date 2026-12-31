---
title: BM50 两数之和
permalink: /solo-algorithm/interview-101/twoSum.html
---

# BM50 两数之和

## 题目描述

给出一个升序排列的数组 numbers 和一个目标值 target，请你在该数组中找出和为目标值的两个整数，并返回它们的数组下标（下标从 1 开始，且下标 1 < 下标 2）。假设每个输入只对应唯一的答案。

要求：空间复杂度 $O(n)$，时间复杂度 $O(n)$。

示例：

```text
输入：[3, 2, 4], 6
输出：[2, 3]
```

在线刷题：[牛客网](https://www.nowcoder.com/exam/oj/ta?tpId=295)

## 刷题思路

用哈希表记录已经遍历过的数字及其下标：

- 遍历数组，对当前数字 `numbers[i]`，计算差值 `target - numbers[i]`
- 如果哈希表中已有这个差值，说明找到答案，直接返回 `[差值下标 + 1, i + 1]`
- 否则把当前数字和下标存入哈希表

## 代码实现

::: code-tabs#two-sum
@tab TS
@[code ts](@algorithm/interview-101/ts/哈希/TwoSum.ts)

@tab JS
@[code js](@algorithm/interview-101/js/哈希/TwoSum.js)

@tab C
@[code c](@algorithm/interview-101/c/哈希/TwoSum.c)

@tab Java
@[code java](@algorithm/interview-101/java/哈希/TwoSum.java)
:::

## 一些建议

- 题目要求返回 1 基下标，最后记得 `+ 1`
- 判断 `map.get` 是否存在要用 `!== undefined`，不能用 `if (map.get(...))`，下标 0 会被当成假值
- 数组有序时也能用双指针，时间 $O(n)$、空间 $O(1)$
