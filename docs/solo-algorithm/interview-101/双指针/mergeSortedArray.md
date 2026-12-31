---
title: BM87 合并两个有序的数组
permalink: /solo-algorithm/interview-101/mergeSortedArray.html
---

# BM87 合并两个有序的数组

## 题目描述

给出两个有序的整数数组 A 和 B，请将数组 B 合并到数组 A 中，变成一个有序的数组。可以假设 A 数组有足够的空间存放 B 数组的元素。

本题实现为返回合并后的新升序数组，不修改入参。

要求：空间复杂度 $O(m + n)$，时间复杂度 $O(m + n)$。

示例：

```text
输入：[1, 3, 5], [2, 4, 6]
输出：[1, 2, 3, 4, 5, 6]
```

在线刷题：[牛客网](https://www.nowcoder.com/exam/oj/ta?tpId=295)

## 刷题思路

双指针归并：

- 指针 `i` 指向 a 的开头，`j` 指向 b 的开头
- 每次比较 `a[i]` 和 `b[j]`，把较小的一个放入结果并移动对应指针
- 一个数组用完后，把另一个数组剩余的元素依次追加到结果中

## 代码实现

::: code-tabs#merge-sorted-array
@tab TS
@[code ts](@algorithm/interview-101/ts/双指针/MergeSortedArray.ts)

@tab JS
@[code js](@algorithm/interview-101/js/双指针/MergeSortedArray.js)

@tab C
@[code c](@algorithm/interview-101/c/双指针/MergeSortedArray.c)

@tab Java
@[code java](@algorithm/interview-101/java/双指针/MergeSortedArray.java)
:::

## 一些建议

- 牛客原题是原地合并（A 有足够空间），要从后往前用双指针填 A，避免覆盖未比较的元素
- 比较用 `<=`，相等元素能保持原有相对顺序
