---
title: BM88 判断是否为回文字符串
permalink: /solo-algorithm/interview-101/isPalindrome.html
---

# BM88 判断是否为回文字符串

## 题目描述

给出一个长度为 n 的字符串，编写一个函数来判断该字符串是否为回文字符串。回文字符串是指正着读和反着读都一样的字符串。判断时忽略大小写和非字母数字字符。

要求：空间复杂度 $O(n)$，时间复杂度 $O(n)$。

示例：

```text
输入："absba"
输出：true

输入："ranko"
输出：false
```

在线刷题：[牛客网](https://www.nowcoder.com/exam/oj/ta?tpId=295)

## 刷题思路

先用正则过滤掉非字母数字字符并统一转成小写，再用双指针从两端向中间比较：

- `left` 指向开头，`right` 指向结尾
- 两字符不相等直接返回 `false`
- 相等则左指针右移、右指针左移
- 指针相遇或交错时返回 `true`

## 代码实现

::: code-tabs#is-palindrome
@tab TS
@[code ts](@algorithm/interview-101/ts/双指针/IsPalindrome.ts)

@tab JS
@[code js](@algorithm/interview-101/js/双指针/IsPalindrome.js)

@tab C
@[code c](@algorithm/interview-101/c/双指针/IsPalindrome.c)

@tab Java
@[code java](@algorithm/interview-101/java/双指针/IsPalindrome.java)
:::

## 一些建议

- 牛客原题只含小写字母，过滤逻辑可以省；保留预处理是为了兼容带空格、标点和大写字母的输入
- 用 `split('').reverse().join('')` 之前先处理好大小写和符号
