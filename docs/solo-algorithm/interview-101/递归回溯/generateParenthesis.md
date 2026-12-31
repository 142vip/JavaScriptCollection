---
title: BM60 括号生成
permalink: /solo-algorithm/interview-101/generateParenthesis.html
---

# BM60 括号生成

## 题目描述

给出 n 对括号，请编写一个函数来生成所有的由 n 对括号组成的合法组合。

要求：空间复杂度 $O(n)$，时间复杂度 $O(2^n)$。

示例：

```text
输入：3
输出：["((()))", "(()())", "(())()", "()(())", "()()()"]
```

在线刷题：[牛客网](https://www.nowcoder.com/exam/oj/ta?tpId=295)

## 刷题思路

回溯构造括号字符串，记录已使用的左括号数 `open` 和右括号数 `close`：

- 左括号数量小于 n 时，可以继续加左括号
- 右括号数量小于左括号数量时（保证任意前缀中左括号不少于右括号），可以加右括号
- 字符串长度达到 `2n` 时，得到一个合法组合

## 代码实现

::: code-tabs#generate-parenthesis
@tab TS
@[code ts](@algorithm/interview-101/ts/递归回溯/GenerateParenthesis.ts)

@tab JS
@[code js](@algorithm/interview-101/js/递归回溯/GenerateParenthesis.js)

@tab C
@[code c](@algorithm/interview-101/c/递归回溯/GenerateParenthesis.c)

@tab Java
@[code java](@algorithm/interview-101/java/递归回溯/GenerateParenthesis.java)
:::

## 一些建议

- `open < n` 和 `close < open` 两个条件保证了所有生成的序列都合法，结尾不需要再校验
- 漏掉 `close < open` 会生成 `")("` 这类非法组合
- n 为 0 时返回 `[""]`
