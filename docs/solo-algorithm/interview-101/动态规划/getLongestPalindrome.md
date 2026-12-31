---
title: BM73 最长回文子串
permalink: /solo-algorithm/interview-101/getLongestPalindrome.html
---

# BM73 最长回文子串

## 题目描述

对于一个字符串，请设计一个高效算法，计算其中最长回文子串的长度。回文子串是正着读和反着读都一样的连续子串。

要求：空间复杂度 $O(1)$，时间复杂度 $O(n^2)$。

示例：

```text
输入："ababc"
输出：3

输入："abba"
输出：4
```

在线刷题：[牛客网](https://www.nowcoder.com/exam/oj/ta?tpId=295)

## 刷题思路

中心扩展法，枚举回文串的中心：

- 回文中心可能是单个字符（奇数长度回文），也可能是两个字符之间（偶数长度回文）
- 对每个位置 `i`，分别以 `(i, i)` 和 `(i, i + 1)` 为中心向两侧扩展
- 只要左右字符相等就继续扩展，越界或不相等时停止
- 扩展完成后回文长度为 `right - left - 1`（因为多走了一步），取所有中心的最大值

## 代码实现

::: code-tabs#get-longest-palindrome
@tab TS
@[code ts](@algorithm/interview-101/ts/动态规划/GetLongestPalindrome.ts)

@tab JS
@[code js](@algorithm/interview-101/js/动态规划/GetLongestPalindrome.js)

@tab C
@[code c](@algorithm/interview-101/c/动态规划/GetLongestPalindrome.c)

@tab Java
@[code java](@algorithm/interview-101/java/动态规划/GetLongestPalindrome.java)
:::

## 一些建议

- 每个位置要同时算奇数长度和偶数长度，只算奇数会漏掉 `"abba"` 这种
- `right - left - 1` 来自循环结束时左右指针各越过回文串边界一步
- 也可以用 `dp[i][j]` 从短到长枚举，复杂度相同
