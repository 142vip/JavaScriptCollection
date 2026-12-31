---
title: BM53 缺失的第一个正整数
permalink: /solo-algorithm/interview-101/firstMissingPositive.html
---

# BM53 缺失的第一个正整数

## 题目描述

给定一个无重复元素的整数数组 nums，请你找出其中没有出现的最小的正整数。

要求：空间复杂度 $O(1)$，时间复杂度 $O(n)$。

示例：

```text
输入：[1, 0, 2]
输出：3

输入：[-2, 3, 1]
输出：2
```

在线刷题：[牛客网](https://www.nowcoder.com/exam/oj/ta?tpId=295)

## 刷题思路

思路是「把数字 x 放到下标 x - 1 的位置上」（原地哈希）：

- 遍历数组，如果 `nums[i]` 在 `[1, n]` 范围内，并且它还没有待在自己的位置上，就把它和 `nums[nums[i] - 1]` 交换
- 用 `while` 持续交换，直到当前位置的数不需要再调整
- 再次遍历数组，第一个 `nums[i] !== i + 1` 的位置，答案就是 `i + 1`
- 如果所有位置都正确，说明 1 到 n 都出现了，答案是 `n + 1`

## 代码实现

::: code-tabs#first-missing-positive
@tab TS
@[code ts](@algorithm/interview-101/ts/哈希/FirstMissingPositive.ts)

@tab JS
@[code js](@algorithm/interview-101/js/哈希/FirstMissingPositive.js)

@tab C
@[code c](@algorithm/interview-101/c/哈希/FirstMissingPositive.c)

@tab Java
@[code java](@algorithm/interview-101/java/哈希/FirstMissingPositive.java)
:::

## 一些建议

- 交换条件里必须带 `nums[nums[i] - 1] !== nums[i]`，否则有重复数字时会在两个位置之间死循环
- 只处理 `1 ~ n` 范围内的数，数组长度为 n，答案一定落在 `1 ~ n + 1`
- 写法会修改原数组，不想改可以先复制一份
