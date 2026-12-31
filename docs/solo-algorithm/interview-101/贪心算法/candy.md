---
title: BM95 分糖果问题
permalink: /solo-algorithm/interview-101/candy.html
---

# BM95 分糖果问题

## 题目描述

一群孩子做游戏，现在请你根据游戏得分来发糖果，要求如下：

1. 每个孩子不管得分多少，起码分到一个糖果
2. 相邻的两个孩子，得分高的孩子要比得分低的孩子拿到的糖果多

求最少需要准备多少糖果。

要求：空间复杂度 $O(n)$，时间复杂度 $O(n)$。

示例：

```text
输入：[1, 1, 2]
输出：4
说明：第一个孩子 1 个，第二个孩子 1 个，第三个孩子 2 个，共 4 个

输入：[1, 0, 2]
输出：5
说明：第一个孩子 2 个，第二个孩子 1 个，第三个孩子 2 个，共 5 个
```

在线刷题：[牛客网](https://www.nowcoder.com/exam/oj/ta?tpId=295)

## 刷题思路

两次贪心遍历：

- 每个人先发 1 个糖果
- 从左往右遍历：如果当前得分比左边高，`left[i] = left[i - 1] + 1`，保证「左邻居」约束
- 从右往左遍历：如果当前得分比右边高，`right[i] = right[i + 1] + 1`，保证「右邻居」约束
- 每个位置最终取 `max(left[i], right[i])`，同时满足两侧约束且总和最小

## 代码实现

::: code-tabs#candy
@tab TS
@[code ts](@algorithm/interview-101/ts/贪心算法/Candy.ts)

@tab JS
@[code js](@algorithm/interview-101/js/贪心算法/Candy.js)

@tab C
@[code c](@algorithm/interview-101/c/贪心算法/Candy.c)

@tab Java
@[code java](@algorithm/interview-101/java/贪心算法/Candy.java)
:::

## 一些建议

- 左右同时贪心一次遍历解决不了「先降后升」的波谷，拆成两个方向的独立约束再取较大值更清晰
- 这是相邻约束类题目的通用套路
- 要求 $O(1)$ 空间可以在第二遍从右往左时用递减计数，但 $O(n)$ 空间的双数组写法更稳妥
