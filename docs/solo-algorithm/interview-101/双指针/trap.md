---
title: BM94 接雨水问题
permalink: /solo-algorithm/interview-101/trap.html
---

# BM94 接雨水问题

## 题目描述

给定一个整形数组 arr，已知其中所有的值都是非负的，将这个数组看作一个柱子高度图，计算按此排列的柱子，下雨之后能接多少雨水（每根柱子宽度为 1）。

要求：空间复杂度 $O(1)$，时间复杂度 $O(n)$。

示例：

```text
输入：[3, 1, 2, 5, 2, 4]
输出：5
说明：能接的雨水总量为 5
```

在线刷题：[牛客网](https://www.nowcoder.com/exam/oj/ta?tpId=295)

## 刷题思路

双指针 + 左右最大值：

- 每个位置能接的水量 = `min(左侧最高, 右侧最高) - 当前高度`（小于 0 时取 0）
- 用 `left`、`right` 从两端向中间遍历，同时维护 `leftMax` 和 `rightMax`
- 当 `leftMax < rightMax` 时，说明 `left` 位置的左侧最高比右侧最高小，当前位置的储水量只由 `leftMax` 决定，可以放心累加 `leftMax - height[left]` 并右移 `left`
- 否则右侧同理，累加 `rightMax - height[right]` 并左移 `right`

## 代码实现

::: code-tabs#trap
@tab TS
@[code ts](@algorithm/interview-101/ts/双指针/Trap.ts)

@tab JS
@[code js](@algorithm/interview-101/js/双指针/Trap.js)

@tab C
@[code c](@algorithm/interview-101/c/双指针/Trap.c)

@tab Java
@[code java](@algorithm/interview-101/java/双指针/Trap.java)
:::

## 一些建议

- 预处理 `leftMax`、`rightMax` 两个数组再逐位求和，$O(n)$ 时间、$O(n)$ 空间，最好写
- 双指针把空间降到 $O(1)$，依据是较矮的一侧已经确定，不再受另一侧更高柱子的影响
- 单调栈按横向分层算也可以，思路不同，结果一样
