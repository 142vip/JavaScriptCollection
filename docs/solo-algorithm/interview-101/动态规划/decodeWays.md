---
title: BM69 把数字翻译成字符串
permalink: /solo-algorithm/interview-101/decodeWays.html
---

# BM69 把数字翻译成字符串

## 题目描述

有一种将字母编码成数字的方式：`'a' -> 1`，`'b' -> 2`，...，`'z' -> 26`。现在给一个数字字符串，请计算这个字符串有多少种可能的解码方式。

要求：空间复杂度 $O(n)$，时间复杂度 $O(n)$。

示例：

```text
输入："12"
输出：2

输入："226"
输出：3
```

在线刷题：[牛客网](https://www.nowcoder.com/exam/oj/ta?tpId=295)

## 刷题思路

定义 `dp[i]` 为前 i 个字符的解码方式数：

- `dp[0] = 1`，`dp[1]` 取决于第一个字符是否为 `'0'`
- 第 i 个字符单独解码：如果它在 `1 ~ 9` 之间，`dp[i] += dp[i - 1]`
- 第 i-1 和 i 两个字符合并解码：如果组成的数字在 `10 ~ 26` 之间，`dp[i] += dp[i - 2]`
- 最终答案是 `dp[n]`

## 代码实现

::: code-tabs#decode-ways
@tab TS
@[code ts](@algorithm/interview-101/ts/动态规划/DecodeWays.ts)

@tab JS
@[code js](@algorithm/interview-101/js/动态规划/DecodeWays.js)

@tab C
@[code c](@algorithm/interview-101/c/动态规划/DecodeWays.c)

@tab Java
@[code java](@algorithm/interview-101/java/动态规划/DecodeWays.java)
:::

## 一些建议

- 两位合并解码的范围是 `10 ~ 26`，`0` 不能单独解码，但 `10`、`20` 可以整体解码
- 递推用 `i - 2` 和 `i - 1` 两个状态，单独解码时要跳过 `0` 的情况
