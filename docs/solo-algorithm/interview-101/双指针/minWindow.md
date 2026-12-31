---
title: BM90 最小覆盖子串
permalink: /solo-algorithm/interview-101/minWindow.html
---

# BM90 最小覆盖子串

## 题目描述

给出两个字符串 s 和 t，要求在 s 中找出最短的包含 t 中所有字符的连续子串。保证 s 和 t 中只包含大小写英文字母。如果 s 中不存在这样的子串，返回空字符串 `""`。

要求：空间复杂度 $O(n)$，时间复杂度 $O(n)$。

示例：

```text
输入："XDOYEZODEYXNZ", "XYZ"
输出："YXNZ"
```

在线刷题：[牛客网](https://www.nowcoder.com/exam/oj/ta?tpId=295)

## 刷题思路

滑动窗口 + 哈希表计数：

- 用 `need` 记录目标串 t 中每个字符需要的数量，`window` 记录当前窗口内每个字符的数量
- `valid` 记录已经「数量达标」的字符种类数
- 右指针不断向右扩展，把字符加入窗口，达标时 `valid` 加一
- 当 `valid === need.size` 时说明当前窗口覆盖了 t，尝试更新最小长度，然后收缩左指针直到窗口不再满足条件

## 代码实现

::: code-tabs#min-window
@tab TS
@[code ts](@algorithm/interview-101/ts/双指针/MinWindow.ts)

@tab JS
@[code js](@algorithm/interview-101/js/双指针/MinWindow.js)

@tab C
@[code c](@algorithm/interview-101/c/双指针/MinWindow.c)

@tab Java
@[code java](@algorithm/interview-101/java/双指针/MinWindow.java)
:::

## 一些建议

- `valid` 统计的是字符种类数，不是字符总数：只有计数刚好等于需求时才 `+1`，小于需求时才 `-1`
- 用 `start` 和 `minLength` 记录结果，循环结束后再切片，别在窗口里反复拼字符串
