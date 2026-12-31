---
title: 矩形覆盖
permalink: /solo-algorithm/sword-point/rect-cover.html
---

# 矩形覆盖

## 题目描述

可以用 2×1 的小矩形横着或者竖着去覆盖更大的矩形。请问用 n 个 2×1 的小矩形无重叠地覆盖一个 2×n 的大矩形，总共有多少种方法？

示例：

```text
输入：3
返回值：3
```

数据范围：0 ≤ n ≤ 40。

在线刷题：[牛客网](https://www.nowcoder.com/exam/oj/ta?tpId=13)

## 刷题思路

看 2×n 矩形最左边怎么放：

- 竖着放一个 2×1，剩下 2×(n - 1) 的区域，有 `f(n - 1)` 种
- 横着放，必然要上下叠两个，剩下 2×(n - 2) 的区域，有 `f(n - 2)` 种

所以 `f(n) = f(n - 1) + f(n - 2)`，`f(1) = 1`、`f(2) = 2`，又是斐波那契的变形。

## 代码实现

::: code-tabs#rect-cover
@tab TS
@[code ts](@algorithm/sword-point/ts/动态规划/RectCover.ts)

@tab JS
@[code js](@algorithm/sword-point/js/动态规划/RectCover.js)

@tab C
@[code c](@algorithm/sword-point/c/动态规划/RectCover.c)

@tab Java
@[code java](@algorithm/sword-point/java/动态规划/RectCover.java)
:::

## 一些建议

- n = 0 时答案是 0，这一项最好和题目确认
- n ≤ 2 直接返回 n，能省掉特判
- 和跳台阶的递推相同，区别只在 `f(0)` 的定义，建议和「跳台阶」「斐波那契」放在一起记
