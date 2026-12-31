---
title: BM77 最长的括号子串
permalink: /solo-algorithm/interview-101/longestValidParentheses.html
---

# BM77 最长的括号子串

## 题目描述

给出一个长度为 n 的仅包含 `'('` 和 `')'` 的字符串，计算最长的格式正确的括号子串的长度。子串必须连续。

要求：空间复杂度 $O(n)$，时间复杂度 $O(n)$。

示例：

```text
输入：")()())"
输出：4

输入："(()"
输出：2
```

在线刷题：[牛客网](https://www.nowcoder.com/exam/oj/ta?tpId=295)

## 刷题思路

用栈保存「可能成为合法子串起点的下标」：

- 栈初始放入 `-1` 作为哨兵，表示起点前一个位置
- 遇到 `'('` 就把下标入栈
- 遇到 `')'` 先弹出栈顶配对；如果此时栈为空，说明这个 `')'` 没有匹配的左括号，把它的下标入栈作为新的边界
- 否则当前有效子串长度就是 `i - stack[stack.length - 1]`，更新最大值

## 代码实现

::: code-tabs#longest-valid-parentheses
@tab TS
@[code ts](@algorithm/interview-101/ts/动态规划/LongestValidParentheses.ts)

@tab JS
@[code js](@algorithm/interview-101/js/动态规划/LongestValidParentheses.js)

@tab C
@[code c](@algorithm/interview-101/c/动态规划/LongestValidParentheses.c)

@tab Java
@[code java](@algorithm/interview-101/java/动态规划/LongestValidParentheses.java)
:::

## 一些建议

- 栈里存下标而不是括号字符，弹出后可以直接用 `i - 栈顶` 算长度
- `-1` 哨兵不能省，否则第一段合法括号的长度会算错
- 遇到无法配对的 `')'` 要把它的下标入栈，作为下一段的边界
