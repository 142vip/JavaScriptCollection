---
title: 从1到n整数中1出现的次数
permalink: /solo-algorithm/sword-point/number-count-in-n.html
---

# 从1到n整数中1出现的次数

## 题目描述

输入一个整数 n，求 1 到 n 这 n 个整数的十进制表示中 1 出现的次数。

例如 1 到 13 中包含 1 的数字有 1、10、11、12、13，因此共出现 6 次。注意 11 这种情况算两次。

进阶：空间复杂度 $O(1)$，时间复杂度 $O(\log n)$。

数据范围：1 ≤ n ≤ 30000。

在线刷题：[牛客网](https://www.nowcoder.com/practice/bd7f978302044eee894445e244c7eee6)

## 刷题思路

按数位统计：对每一位（个位、十位、百位……）分别计算 1 在该位出现的次数。设当前位因子为 `factor`，把 n 拆成高位 `higher`、当前位 `current`、低位 `lower`：

- `current === 0`：该位出现 1 的次数为 `higher * factor`
- `current === 1`：次数为 `higher * factor + lower + 1`
- `current > 1`：次数为 `(higher + 1) * factor`

累加所有数位的结果。

## 代码实现

::: code-tabs#number-of1-between1-and-n
@tab TS
@[code ts](@algorithm/sword-point/ts/数学/NumberOf1Between1AndN.ts)

@tab JS
@[code js](@algorithm/sword-point/js/数学/NumberOf1Between1AndN.js)

@tab C
@[code c](@algorithm/sword-point/c/数学/NumberOf1Between1AndN.c)

@tab Java
@[code java](@algorithm/sword-point/java/数学/NumberOf1Between1AndN.java)
:::

## 一些建议

- 暴力数 1 是 $O(n \log n)$，n 到 10⁹ 会超时，面试直接写数位统计
- 循环条件 `factor <= n`，每轮 `factor *= 10`，别用 `i <= n / 10` 这种取巧写法，容易漏最高位
- n = 0 时返回 0
