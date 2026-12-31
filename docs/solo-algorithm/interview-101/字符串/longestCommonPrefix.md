---
title: BM84 最长公共前缀
permalink: /solo-algorithm/interview-101/longestCommonPrefix.html
---

# BM84 最长公共前缀

## 题目描述

给你一个大小为 n 的字符串数组 strs，其中包含 n 个字符串，编写一个函数来查找字符串数组中的最长公共前缀。如果不存在公共前缀，返回空字符串 `""`。

要求：空间复杂度 $O(1)$，时间复杂度 $O(mn)$。

示例：

```text
输入：["abca", "abc", "abca", "abc", "abcc"]
输出："abc"

输入：["a"]
输出："a"
```

在线刷题：[牛客网](https://www.nowcoder.com/exam/oj/ta?tpId=295)

## 刷题思路

以第一个字符串作为初始前缀，依次和后面的每个字符串比较：

- 从左往右比较 `prefix` 与当前字符串，找到第一个不同的位置 `j`
- 把 `prefix` 截断为前 `j` 个字符
- 如果前缀变成空串，就不需要继续比较，直接返回

## 代码实现

::: code-tabs#longest-common-prefix
@tab TS
@[code ts](@algorithm/interview-101/ts/字符串/LongestCommonPrefix.ts)

@tab JS
@[code js](@algorithm/interview-101/js/字符串/LongestCommonPrefix.js)

@tab C
@[code c](@algorithm/interview-101/c/字符串/LongestCommonPrefix.c)

@tab Java
@[code java](@algorithm/interview-101/java/字符串/LongestCommonPrefix.java)
:::

## 一些建议

- 循环条件同时限制 `j < prefix.length` 和 `j < strs[i].length`，否则某个字符串是另一个的前缀时会越界
- 也可以纵向逐列比较，两种写法复杂度都是 $O(mn)$
