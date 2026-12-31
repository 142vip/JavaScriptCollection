---
title: BM92 最长无重复子数组
permalink: /solo-algorithm/interview-101/maxUniqueLength.html
---

# BM92 最长无重复子数组

## 题目描述

给定一个长度为 n 的数组 arr，返回 arr 的最长无重复元素子数组的长度，无重复指的是所有数字都不相同。子数组是连续的，比如 `[1,3,5,7,9]` 的子数组有 `[1,3]`、`[3,5,7]` 等等，但 `[1,3,7]` 不是子数组。

要求：空间复杂度 $O(n)$，时间复杂度 $O(n)$。

示例：

```text
输入：[2, 3, 4, 5]
输出：4
说明：[2, 3, 4, 5] 是最长无重复子数组

输入：[2, 2, 3, 4, 3]
输出：3
说明：[2, 3, 4] 和 [3, 4, 3] 中前者无重复，长度为 3
```

在线刷题：[牛客网](https://www.nowcoder.com/exam/oj/ta?tpId=295)

## 刷题思路

滑动窗口 + Set：

- 右指针不断向右扩展，把新元素加入窗口
- 如果新元素已经在窗口中，说明出现重复，持续把左指针元素移出窗口并右移左指针，直到窗口内没有该元素
- 每次扩展后，当前窗口 `[left, right]` 一定无重复，用 `right - left + 1` 更新最大长度

## 代码实现

::: code-tabs#max-unique-length
@tab TS
@[code ts](@algorithm/interview-101/ts/双指针/MaxUniqueLength.ts)

@tab JS
@[code js](@algorithm/interview-101/js/双指针/MaxUniqueLength.js)

@tab C
@[code c](@algorithm/interview-101/c/双指针/MaxUniqueLength.c)

@tab Java
@[code java](@algorithm/interview-101/java/双指针/MaxUniqueLength.java)
:::

## 一些建议

- 用 Set 滑动窗口即可；也可以用 `Map` 记录每个值上次出现的位置，左指针直接跳到 `lastIndex + 1`，省掉 while 循环
- 更新答案要放在元素加入窗口之后
