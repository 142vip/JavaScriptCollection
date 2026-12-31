---
title: 数值的整数次方
permalink: /solo-algorithm/sword-point/power.html
---

# 数值的整数次方

## 题目描述

给定一个浮点数 `base` 和一个整数 `exponent`，求 `base` 的 `exponent` 次方。

说明：

- 保证 `base` 和 `exponent` 不同时为 0
- 不使用库函数，同时不需要考虑大数问题

示例：

```text
输入：2.0, 3
返回值：8.0

输入：2.0, -2
返回值：0.25
```

数据范围：|base| ≤ 100，|exponent| ≤ 150。

在线刷题：[牛客网](https://www.nowcoder.com/exam/oj/ta?tpId=13)

## 刷题思路

暴力相乘需要 $O(|exponent|)$ 次乘法，用快速幂可以降到 $O(\log |exponent|)$：把指数看成二进制，从低位开始：

- 当前位为 1，把当前底数乘入结果
- 每轮底数平方，指数右移一位

负指数先按正指数算出结果，最后取倒数。

## 代码实现

::: code-tabs#power
@tab TS
@[code ts](@algorithm/sword-point/ts/分治/Power.ts)

@tab JS
@[code js](@algorithm/sword-point/js/分治/Power.js)

@tab C
@[code c](@algorithm/sword-point/c/分治/Power.c)

@tab Java
@[code java](@algorithm/sword-point/java/分治/Power.java)
:::

## 一些建议

- 不要用 `Math.pow`，这题考的就是手写快速幂
- 指数为负时先算正指数再取一次倒数，别写成 `base = 1 / base` 反复取倒数，浮点误差会累积
- 牛客用近似值比较浮点结果，按正常返回值输出即可
