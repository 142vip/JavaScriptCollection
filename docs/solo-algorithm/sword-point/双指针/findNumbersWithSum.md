---
title: 和为S的两个数字
permalink: /solo-algorithm/sword-point/find-sum-nums.html
---

# 和为S的两个数字

## 题目描述

输入一个升序数组 `array` 和一个数字 `sum`，在数组中查找两个数，使得它们的和正好是 `sum`。如果有多对数字的和等于 `sum`，返回乘积最小的一对；如果找不出这样的数字，返回空数组。

数据范围：`2 <= array.length <= 1000`，每个数的绝对值不超过 100000。

示例：输入 `[1, 2, 4, 7, 11, 15]`，`sum = 15`，返回 `[4, 11]`。

在线刷题：[牛客网](https://www.nowcoder.com/practice/390da4f7a00f44bea7c2f3d19491311b)

## 刷题思路

数组是升序的，用左右两个指针从两端向中间夹逼：两数之和等于 `sum` 时返回；小于 `sum` 说明左指针的数太小，左指针右移；大于 `sum` 说明右指针的数太大，右指针左移。

第一次命中的组合就是乘积最小的一组，因为两数越接近乘积越大，和最远的两数一定先被比较到。时间 $O(n)$，空间 $O(1)$。

## 代码实现

::: code-tabs#find-numbers-with-sum
@tab TS
@[code ts](@algorithm/sword-point/ts/双指针/FindNumbersWithSum.ts)

@tab JS
@[code js](@algorithm/sword-point/js/双指针/FindNumbersWithSum.js)

@tab C
@[code c](@algorithm/sword-point/c/双指针/FindNumbersWithSum.c)

@tab Java
@[code java](@algorithm/sword-point/java/双指针/FindNumbersWithSum.java)
:::

## 一些建议

- 题目要求乘积最小的一对，双指针从两端出发天然满足，不用枚举所有组合
- 只要求任意一组时也要注意返回类型是数组，找不到返回 `[]`，不要返回 `null` 或 `[0, 0]`
- 数组长度小于 2 时 `left < right` 循环会自然跳过
