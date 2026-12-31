---
title: BM66 最长公共子串
permalink: /solo-algorithm/interview-101/longestCommonSubstring.html
---

# BM66 最长公共子串

## 题目描述

给定两个字符串 str1 和 str2，输出两个字符串的最长公共子串，保证 str1 和 str2 的最长公共子串存在且唯一。如果不存在，返回 `"-1"`。

注意子串要求连续，和子序列不同。

要求：空间复杂度 $O(mn)$，时间复杂度 $O(mn)$。

示例：

```text
输入："1AB2345CD", "12345EF"
输出："2345"

输入："abc", "def"
输出："-1"
```

在线刷题：[牛客网](https://www.nowcoder.com/exam/oj/ta?tpId=295)

## 刷题思路

与最长公共子序列不同，子串必须连续：

- `dp[i][j]` 表示以 `str1[i - 1]` 和 `str2[j - 1]` 结尾的最长公共子串长度
- 字符相等时 `dp[i][j] = dp[i - 1][j - 1] + 1`；不相等时直接置 0（不能继承上方或左方）
- 用一个变量记录最大长度，并记下此时的结束下标 `endIndex`
- 最后从 `str1` 中截取 `[endIndex - maxLength, endIndex)` 就是答案

## 代码实现

::: code-tabs#longest-common-substring
@tab TS
@[code ts](@algorithm/interview-101/ts/动态规划/LongestCommonSubstring.ts)

@tab JS
@[code js](@algorithm/interview-101/js/动态规划/LongestCommonSubstring.js)

@tab C
@[code c](@algorithm/interview-101/c/动态规划/LongestCommonSubstring.c)

@tab Java
@[code java](@algorithm/interview-101/java/动态规划/LongestCommonSubstring.java)
:::

## 一些建议

- 子串要求连续，字符不相等时 `dp` 只能归 0，不能取 `max(dp[i-1][j], dp[i][j-1])`
- 记录结束下标后直接从 `str1` 切片还原，不用额外保存字符串
