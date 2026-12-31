---
title: 和为S的连续正数序列
permalink: /solo-algorithm/sword-point/find-continuous-sequence.html
---

# 和为S的连续正数序列

## 题目描述

输入一个正数 `sum`，打印出所有和为 `sum` 的连续正数序列（至少含有两个数）。

例如输入 15，由于 `1+2+3+4+5 = 4+5+6 = 7+8 = 15`，所以输出 3 个连续序列：`[[1, 2, 3, 4, 5], [4, 5, 6], [7, 8]]`（序列之间按首个数字从小到大排列）。

数据范围：1 ≤ sum ≤ 100。

在线刷题：[牛客网](https://www.nowcoder.com/exam/oj/ta?tpId=13)

## 刷题思路

维护一个窗口 `[left, right]` 及窗口内元素和 `current`。初始 `left = 1, right = 2`，当 `current` 小于 `sum` 时右指针右移并加上新元素；当 `current` 大于 `sum` 时把左指针元素移出窗口并左移；相等时记录当前序列，再一起移动左指针。

左右指针都只向右移动，时间复杂度 $O(n)$。

## 代码实现

::: code-tabs#find-continuous-sequence
@tab TS
@[code ts](@algorithm/sword-point/ts/双指针/FindContinuousSequence.ts)

@tab JS
@[code js](@algorithm/sword-point/js/双指针/FindContinuousSequence.js)

@tab C
@[code c](@algorithm/sword-point/c/双指针/FindContinuousSequence.c)

@tab Java
@[code java](@algorithm/sword-point/java/双指针/FindContinuousSequence.java)
:::

## 一些建议

- 左指针最多枚举到 `(sum + 1) / 2`，再往后第一个数就超过 `sum`
- `sum <= 2` 时不存在两个正数之和，直接返回空数组
- 窗口从左往右扩张，记录的序列天然升序
