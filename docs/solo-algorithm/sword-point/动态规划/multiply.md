---
title: 构建乘积数组
permalink: /solo-algorithm/sword-point/multiply.html
---

# 构建乘积数组

## 题目描述

给定一个数组 `A`，请构建一个数组 `B`，其中 `B[i]` 的值是数组 `A` 中除下标 i 之外所有元素的乘积。

要求：

- 不能使用除法
- 保证数组元素均为正整数

示例：

```text
输入：[1, 2, 3, 4, 5]
返回值：[120, 60, 40, 30, 24]
```

数据范围：0 ≤ n ≤ 1000，数组中元素满足 1 ≤ val ≤ 100。

在线刷题：[牛客网](https://www.nowcoder.com/exam/oj/ta?tpId=13)

## 刷题思路

把 `B[i]` 拆成「左边所有数的乘积」乘「右边所有数的乘积」：

- 正序遍历一次，`B[i]` 先存 `A[0] * ... * A[i - 1]`
- 逆序遍历一次，用一个变量记录右边乘积，乘进去

两次遍历都不用除法，时间复杂度 $O(n)$。

## 代码实现

::: code-tabs#multiply
@tab TS
@[code ts](@algorithm/sword-point/ts/动态规划/Multiply.ts)

@tab JS
@[code js](@algorithm/sword-point/js/动态规划/Multiply.js)

@tab C
@[code c](@algorithm/sword-point/c/动态规划/Multiply.c)

@tab Java
@[code java](@algorithm/sword-point/java/动态规划/Multiply.java)
:::

## 一些建议

- 不允许用除法：既违反要求，数组里有 0 时总乘积为 0，方案也直接失效
- 边界：长度 0 返回空数组，长度 1 返回 `[1]`（空乘积）
- 从末尾逆序遍历，后缀变量初始为 1
