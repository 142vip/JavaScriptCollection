---
title: 剪绳子
permalink: /solo-algorithm/sword-point/cut-rope.html
---

# 剪绳子

## 题目描述

给你一根长度为 n 的绳子，请把绳子剪成整数长的 m 段（m、n 都是整数，n > 1 且 m > 1），每段绳子的长度记为 k[1]、……、k[m]，求 k[1] × k[2] × …… × k[m] 的最大乘积。

例如绳长为 8 时，剪成 2、3、3 三段，最大乘积为 18。

示例：

```text
输入：8
返回值：18
```

数据范围：2 ≤ n ≤ 60。

进阶：空间复杂度 $O(1)$，时间复杂度 $O(n)$。

在线刷题：[牛客网](https://www.nowcoder.com/practice/57d85990ba5b440ab888fc72b0751bf8)

## 刷题思路

尽量剪出长度为 3 的段，因为 3 的收益最高（2 和 3 拆开对比，3 × 3 > 2 × 2 × 2，而 4 直接拆成 2 + 2 和本身相等）。设 `parts = n / 3`，`rest = n % 3`：

- `rest === 0`：全部剪成 3，结果是 `3^parts`
- `rest === 1`：把最后一个 3 和余下的 1 换成 2 + 2，结果是 `3^(parts - 1) * 4`
- `rest === 2`：直接多乘一个 2，结果是 `3^parts * 2`

n ≤ 3 时题目要求至少剪一刀，结果是 `n - 1`。

## 代码实现

::: code-tabs#cut-rope
@tab TS
@[code ts](@algorithm/sword-point/ts/贪心思想/CutRope.ts)

@tab JS
@[code js](@algorithm/sword-point/js/贪心思想/CutRope.js)

@tab C
@[code c](@algorithm/sword-point/c/贪心思想/CutRope.c)

@tab Java
@[code java](@algorithm/sword-point/java/贪心思想/CutRope.java)
:::

## 一些建议

- 有些版本允许不剪，n ≤ 3 直接返回 n；本题必须剪成多段，所以是 `n - 1`，提交前看清题意
- 动态规划也能过，但贪心是 $O(1)$ 空间，「尽量取 3」的结论也能讲清原因
- `rest === 1` 是唯一容易写错的分支
