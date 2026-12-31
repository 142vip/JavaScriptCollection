---
title: 剪绳子（进阶版）
permalink: /solo-algorithm/sword-point/cut-rope-pro.html
---

# 剪绳子（进阶版）

## 题目描述

给你一根长度为 n 的绳子，请把绳子剪成整数长的 m 段（m、n 都是整数，n > 1 且 m > 1），每段绳子的长度记为 k[1]、……、k[m]，求 k[1] × k[2] × …… × k[m] 的最大乘积。

例如绳长为 8 时，剪成 2、3、3 三段，最大乘积为 18。

由于答案过大，请对 998244353 取模。

数据范围：2 ≤ n ≤ 10¹⁴。

进阶：空间复杂度 $O(1)$，时间复杂度 $O(\log n)$。

![剪绳子进阶版示例](../images/cutRopePro.png)

在线刷题：[牛客网](https://www.nowcoder.com/share/jump/8484115461699847635499)

## 刷题思路

和「剪绳子」结论一样：尽量取 3，余数 1 时换成 2 + 2，余数 2 时多乘一个 2。区别在于 n 最大到 10¹⁴，结果要取模，直接算 `3^parts` 会溢出：

- 用快速幂计算 `3^parts mod 998244353`，复杂度 $O(\log n)$
- 模乘过程中两个不足 10⁹ 的数相乘会超过 2⁵³ 的安全整数范围，JavaScript 里用 `BigInt` 运算最省事

最后把 `BigInt` 结果转回 `number`，取模后一定小于 998244353，不会丢精度。

## 代码实现

::: code-tabs#cut-rope-pro
@tab TS
@[code ts](@algorithm/sword-point/ts/贪心思想/CutRopePro.ts)

@tab JS
@[code js](@algorithm/sword-point/js/贪心思想/CutRopePro.js)

@tab C
@[code c](@algorithm/sword-point/c/贪心思想/CutRopePro.c)

@tab Java
@[code java](@algorithm/sword-point/java/贪心思想/CutRopePro.java)
:::

## 一些建议

- 这题的关键不是贪心而是取模：JS 的 `number` 直接算 `(a * b) % mod` 在 a、b 接近 10⁹ 时会算错，要用 `BigInt` 或拆高低位
- `n` 最大 10¹⁴，仍在安全整数范围内，`BigInt(n)` 是精确的
- 输入可能超过 2⁵³ 时，参数要声明为 `bigint` 或 `string`
