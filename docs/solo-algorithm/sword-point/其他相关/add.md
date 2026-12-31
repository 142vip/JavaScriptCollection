---
title: 不用加减乘除做加法
permalink: /solo-algorithm/sword-point/add.html
---

# 不用加减乘除做加法

## 题目描述

写一个函数求两个整数之和，要求函数体内不得使用 `+`、`-`、`*`、`/` 四则运算符号。

数据范围：两个数都满足 -10 ≤ n ≤ 1000。

进阶：空间复杂度 $O(1)$，时间复杂度 $O(1)$。

在线刷题：[牛客网](https://www.nowcoder.com/practice/59ac416b4b944300b617d4f7f111b215)

## 刷题思路

用位运算模拟二进制加法：

- 不考虑进位的结果是 `a ^ b`
- 只考虑进位的结果是 `(a & b) << 1`
- 把两者重新相加，即 `a = a ^ b`、`b = (a & b) << 1`，循环直到进位 b 为 0

注意第二行要用更新前的 a，所以先存下异或结果再算进位。

## 代码实现

::: code-tabs#add
@tab TS
@[code ts](@algorithm/sword-point/ts/其他相关/Add.ts)

@tab JS
@[code js](@algorithm/sword-point/js/其他相关/Add.js)

@tab C
@[code c](@algorithm/sword-point/c/其他相关/Add.c)

@tab Java
@[code java](@algorithm/sword-point/java/其他相关/Add.java)
:::

## 一些建议

- 循环终止条件是进位为 0，不是固定次数
- JS 位运算基于 32 位补码，负数也能直接算，但结果会截断在 32 位内，超过 ±21 亿会出错，本题范围没问题
- `a + b === 0` 第一轮就结束，不用特判
