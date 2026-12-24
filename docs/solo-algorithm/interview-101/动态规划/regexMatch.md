---
title: BM76 正则表达式匹配
permalink: /solo-algorithm/interview-101/regexMatch.html
---

# BM76 正则表达式匹配

## 题目链接

- [牛客网](https://www.nowcoder.com/exam/oj/ta?tpId=295)

## 题目描述

请实现一个函数用来匹配包含 `.` 和 `*` 的正则表达式。模式中的字符 `.` 表示任意一个字符，`*` 表示它前面的字符可以出现任意次（含 0 次）。匹配是指字符串的整个内容匹配整个模式，判断字符串 str 是否匹配 pattern。

要求：空间复杂度 O(mn)，时间复杂度 O(mn)。

示例：

```text
输入："aaa", "a*a"
输出：true

输入："mississippi", "mis*is*p*."
输出：false
```

## 刷题思路

定义 `dp[i][j]` 表示 str 的前 i 个字符能否被 pattern 的前 j 个字符匹配：

- `dp[0][0] = true`，`dp[0][j]` 当 `pattern[j - 1] === '*'` 时可以看 `dp[0][j - 2]`（该组字符出现 0 次）
- 如果 `pattern[j - 1] === '*'`：
  - 若 `pattern[j - 2]` 能匹配 `str[i - 1]`，可以是 `*` 匹配了 0 次（看 `dp[i][j - 2]`）或者多匹配一次（看 `dp[i - 1][j]`）
  - 否则只能让 `*` 匹配 0 次（看 `dp[i][j - 2]`）
- 如果当前字符普通匹配或为 `.`，`dp[i][j] = dp[i - 1][j - 1]`

## 代码实现

### JavaScript

@[code js](@algorithm/interview-101/js/动态规划/regexMatch.js)

### TypeScript

@[code ts](@algorithm/interview-101/ts/动态规划/regexMatch.ts)

## 一些建议

- 处理 `*` 用 `j - 2` 而不是 `j - 1`，`*` 和它前面的字符是一组，出现 0 次时要退回两位
- 第一行 `dp[0][j]` 的初始化别漏，用来处理 `pattern = "a*b*"` 匹配空串
