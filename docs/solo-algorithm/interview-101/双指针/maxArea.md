---
title: BM93 盛水最多的容器
permalink: /solo-algorithm/interview-101/maxArea.html
---

# BM93 盛水最多的容器

## 题目描述

给定一个数组 height，长度为 n，每个数代表坐标轴中的一个点的高度，height[i] 是一个非负整数。在坐标轴中找出可以组成的一个容器，使得容器可以容纳最多的水。容器不能倾斜，水量由最短的板决定。

要求：空间复杂度 $O(1)$，时间复杂度 $O(n)$。

示例：

```text
输入：[1, 7, 3, 2, 8]
输出：21
说明：选择高度为 7 和 8 的两根柱子，底为 3，高为 7，水量为 3 * 7 = 21
```

在线刷题：[牛客网](https://www.nowcoder.com/exam/oj/ta?tpId=295)

## 刷题思路

贪心 + 双指针：

- 初始让 `left` 在最左、`right` 在最右，此时底边最长
- 当前容量 = `(right - left) * min(height[left], height[right])`，用它更新答案
- 容量受限于较短的那根柱子，底边缩短时高想变大只能移动较短的一侧，所以谁矮就向内移动谁
- 两指针相遇时结束

## 代码实现

::: code-tabs#max-area
@tab TS
@[code ts](@algorithm/interview-101/ts/双指针/MaxArea.ts)

@tab JS
@[code js](@algorithm/interview-101/js/双指针/MaxArea.js)

@tab C
@[code c](@algorithm/interview-101/c/双指针/MaxArea.c)

@tab Java
@[code java](@algorithm/interview-101/java/双指针/MaxArea.java)
:::

## 一些建议

- 每次舍弃较短的那根柱子：以它为边的容器底边只会更短、高度又不会超过它，不可能有更优解
- 两边相等时移动哪边都行，这里统一移动右指针
