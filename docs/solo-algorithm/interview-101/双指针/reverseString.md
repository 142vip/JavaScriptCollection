---
title: BM91 反转字符串
permalink: /solo-algorithm/interview-101/reverseString.html
---

# BM91 反转字符串

## 题目描述

写出一个程序，接受一个字符串，然后输出该字符串反转后的字符串。

要求：空间复杂度 $O(n)$，时间复杂度 $O(n)$。

示例：

```text
输入："abcd"
输出："dcba"
```

在线刷题：[牛客网](https://www.nowcoder.com/exam/oj/ta?tpId=295)

## 刷题思路

双指针原地交换：

- 先把字符串转成字符数组（字符串不可变，无法直接交换字符）
- `left` 指向开头，`right` 指向结尾
- 交换 `left` 和 `right` 位置的字符，然后左指针右移、右指针左移
- 当 `left >= right` 时交换结束，数组重新拼接成字符串返回

## 代码实现

::: code-tabs#reverse-string
@tab TS
@[code ts](@algorithm/interview-101/ts/双指针/ReverseString.ts)

@tab JS
@[code js](@algorithm/interview-101/js/双指针/ReverseString.js)

@tab C
@[code c](@algorithm/interview-101/c/双指针/ReverseString.c)

@tab Java
@[code java](@algorithm/interview-101/java/双指针/ReverseString.java)
:::

## 一些建议

- `s.split('').reverse().join('')` 一行能过，但手撕建议用双指针写
- `split('')` 会拆坏 emoji 等代理对，用 `[...s]` 或 `Array.from(s)` 按码点拆更安全
