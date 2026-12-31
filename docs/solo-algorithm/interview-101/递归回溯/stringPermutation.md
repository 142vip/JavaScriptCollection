---
title: BM58 字符串的排列
permalink: /solo-algorithm/interview-101/stringPermutation.html
---

# BM58 字符串的排列

## 题目描述

输入一个长度为 n 的字符串（可能包含重复字符），打印出该字符串中字符的所有排列。你可以以任意顺序返回这个字符串数组，但不能有重复元素。

要求：空间复杂度 $O(n!)$，时间复杂度 $O(n! \times n)$。

示例：

```text
输入："aab"
输出：["aab", "aba", "baa"]
```

在线刷题：[牛客网](https://www.nowcoder.com/exam/oj/ta?tpId=295)

## 刷题思路

把字符串拆成字符数组后按「有重复项全排列」处理：

- 先对字符数组排序，让相同字符相邻
- 用 `used` 标记已选字符，`path` 保存当前路径
- 跳过同一层相同字符的重复选择：`chars[i] === chars[i - 1] && !used[i - 1]`
- 路径长度等于字符串长度时，用 `join('')` 得到排列结果

## 代码实现

::: code-tabs#string-permutation
@tab TS
@[code ts](@algorithm/interview-101/ts/递归回溯/StringPermutation.ts)

@tab JS
@[code js](@algorithm/interview-101/js/递归回溯/StringPermutation.js)

@tab C
@[code c](@algorithm/interview-101/c/递归回溯/StringPermutation.c)

@tab Java
@[code java](@algorithm/interview-101/java/递归回溯/StringPermutation.java)
:::

## 一些建议

- 字符串排序后做去重剪枝，结果天然有序且不重复，不用再用 `Set`
- 空字符串直接返回空数组
- 用 `[...str]` 拆分，含特殊字符的普通字符串也能正确处理
