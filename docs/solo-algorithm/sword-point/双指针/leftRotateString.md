---
title: 左旋转字符串
permalink: /solo-algorithm/sword-point/left-rotate-str.html
---

# 左旋转字符串

## 题目描述

汇编语言中有一种移位指令叫做循环左移（ROL），现在有个简单的任务：给定一个字符串，输出该字符串循环左移 n 位后的结果。

例如字符串 `abcXYZdef`，循环左移 3 位后的结果为 `XYZdefabc`。

数据范围：字符串长度 0 ≤ n ≤ 100，0 ≤ 位移数 k ≤ 100。

在线刷题：[牛客网](https://www.nowcoder.com/exam/oj/ta?tpId=13)

## 刷题思路

设字符串长度为 len，先把位移数对 len 取模，去掉整圈移动。然后从第 `shift` 个字符开始截取到末尾，再拼上前面 `shift` 个字符即可。

如果用三次反转（先反转前半段、再反转后半段、最后整体反转），可以把额外空间压到 $O(1)$，但 JavaScript 字符串不可变，实际收益不大。

## 代码实现

::: code-tabs#left-rotate-string
@tab TS
@[code ts](@algorithm/sword-point/ts/双指针/LeftRotateString.ts)

@tab JS
@[code js](@algorithm/sword-point/js/双指针/LeftRotateString.js)

@tab C
@[code c](@algorithm/sword-point/c/双指针/LeftRotateString.c)

@tab Java
@[code java](@algorithm/sword-point/java/双指针/LeftRotateString.java)
:::

## 一些建议

- 位移数大于长度时先取模，否则 `slice` 会截出空字符串
- 位移为负时用 `((n % len) + len) % len` 处理
- 空字符串直接返回，避免取模时除以 0
