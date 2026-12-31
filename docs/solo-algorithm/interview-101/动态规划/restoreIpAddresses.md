---
title: BM74 数字字符串转化成IP地址
permalink: /solo-algorithm/interview-101/restoreIpAddresses.html
---

# BM74 数字字符串转化成IP地址

## 题目描述

现在有一个只包含数字的字符串，将该字符串转化成 IP 地址的形式，返回所有可能的情况。合法的 IP 地址由四个整数组成，每个整数范围是 `0 ~ 255`（不能有前导零，除非这个整数就是 0）。

要求：空间复杂度 $O(n)$，时间复杂度 $O(3^n)$。

示例：

```text
输入："25525522135"
输出：["255.255.22.135", "255.255.221.35"]

输入："1111"
输出：["1.1.1.1"]
```

在线刷题：[牛客网](https://www.nowcoder.com/exam/oj/ta?tpId=295)

## 刷题思路

回溯枚举每个 IP 段的长度（1 ~ 3）：

- 用一个数组 `segments` 保存已经切出的段
- 已经切出 4 段时，如果刚好用完字符串，就把它们用 `.` 连接成答案
- 每段最多 3 位，如果剩余字符长度超过了「剩余段数 × 3」，当前位置切得不够长，继续尝试更长的段
- 长度大于 1 时不能以 `'0'` 开头；数值大于 255 时，更长的段也只会更大，直接结束循环

## 代码实现

::: code-tabs#restore-ip-addresses
@tab TS
@[code ts](@algorithm/interview-101/ts/动态规划/RestoreIpAddresses.ts)

@tab JS
@[code js](@algorithm/interview-101/js/动态规划/RestoreIpAddresses.js)

@tab C
@[code c](@algorithm/interview-101/c/动态规划/RestoreIpAddresses.c)

@tab Java
@[code java](@algorithm/interview-101/java/动态规划/RestoreIpAddresses.java)
:::

## 一些建议

- 两处合法性检查：不能有前导零（`"01"` 非法）、每段不超过 255
- 剩余长度不够用 `continue`（还能再切长），前导零或超过 255 用 `break`（切长也不合法）
