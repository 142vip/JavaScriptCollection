---
title: BM21 旋转数组的最小数字
permalink: /solo-algorithm/interview-101/minNumberInRotateArray.html
---

# BM21 旋转数组的最小数字

## 题目描述

有一个长度为 n 的非递减数组，将它前面的若干元素搬到数组末尾，称为数组的旋转。输入一个旋转后的数组，输出旋转数组的最小元素。

要求：时间复杂度 $O(\log n)$，空间复杂度 $O(1)$。

示例：

```text
输入：[3, 4, 5, 1, 2]
输出：1
```

数据范围：1 ≤ n ≤ 5000，数组中可能存在重复元素。

在线刷题：[牛客网](https://www.nowcoder.com/exam/oj/ta?tpId=295)

## 刷题思路

把旋转数组看成两段有序序列，最小值就是第二段的第一个元素。用 `mid` 和 `right` 比较：

- `nums[mid] > nums[right]`：说明 `mid` 在左半段，最小值在右半区间，`left = mid + 1`
- `nums[mid] < nums[right]`：说明 `mid` 在右半段，最小值不超过 `mid`，`right = mid`
- `nums[mid] === nums[right]`：有重复元素，无法判断在左还是右，只能 `right--` 缩小范围

## 代码实现

::: code-tabs#min-number-in-rotate-array
@tab TS
@[code ts](@algorithm/interview-101/ts/二分查找/MinNumberInRotateArray.ts)

@tab JS
@[code js](@algorithm/interview-101/js/二分查找/MinNumberInRotateArray.js)

@tab C
@[code c](@algorithm/interview-101/c/二分查找/MinNumberInRotateArray.c)

@tab Java
@[code java](@algorithm/interview-101/java/二分查找/MinNumberInRotateArray.java)
:::

## 一些建议

- 有重复元素时，`nums[right] === nums[mid]` 要执行 `right--`，最坏退化为 $O(n)$，如 `[1,1,1,0,1]`
- 比较对象用 `nums[right]` 而不是 `nums[left]`，最小值靠近右半段末尾，用左端点容易判断错
- 与剑指 Offer 的「旋转数组的最小数字」是同一题
