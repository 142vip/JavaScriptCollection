---
title: BM65 最长公共子序列(二)
permalink: /solo-algorithm/interview-101/longestCommonSubsequence.html
---

# BM65 最长公共子序列(二)

## 题目描述

给定两个字符串 s1、s2，找到它们的最长公共子序列（LCS），并返回该子序列。如果不存在公共子序列，返回 `"-1"`。如果存在多个最长公共子序列，返回其中任意一个即可。

要求：空间复杂度 $O(mn)$，时间复杂度 $O(mn)$。

示例：

```text
输入："1A2C3D4B56", "B1D23A456A"
输出："123456"

输入："abc", "def"
输出："-1"
```

在线刷题：[牛客网](https://www.nowcoder.com/exam/oj/ta?tpId=295)

## 刷题思路

先用动态规划求出 LCS 长度，再从右下角回溯还原字符串：

- `dp[i][j]` 表示 `s1` 前 i 个字符与 `s2` 前 j 个字符的最长公共子序列长度
- 字符相同时 `dp[i][j] = dp[i - 1][j - 1] + 1`，否则取上方和左方的最大值
- 从 `dp[m][n]` 反向回溯：字符相同记录该字符并同时左上移动，否则沿着 `dp` 值更大的方向移动
- 最后把收集到的字符反转就是答案；长度为 0 时返回 `"-1"`

## 代码实现

::: code-tabs#longest-common-subsequence
@tab TS
@[code ts](@algorithm/interview-101/ts/动态规划/LongestCommonSubsequence.ts)

@tab JS
@[code js](@algorithm/interview-101/js/动态规划/LongestCommonSubsequence.js)

@tab C
@[code c](@algorithm/interview-101/c/动态规划/LongestCommonSubsequence.c)

@tab Java
@[code java](@algorithm/interview-101/java/动态规划/LongestCommonSubsequence.java)
:::

## 一些建议

- 题目要求返回具体子序列，求完长度后还要回溯
- 回溯收集的字符是从后往前的，记得 `reverse`
- 没有公共子序列时按题目要求返回 `"-1"`，不是空字符串
