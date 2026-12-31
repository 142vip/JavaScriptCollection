---
title: 旋转数组的最小数字
permalink: /solo-algorithm/sword-point/min-rotate-number.html
---

# 旋转数组的最小数字

## 题目描述

有一个长度为 n 的非降序数组，比如 `[1, 2, 3, 4, 5]`，将它进行旋转，即把最开始的若干个元素搬到末尾，比如变成 `[3, 4, 5, 1, 2]` 或 `[4, 5, 1, 2, 3]`。给定这样一个旋转数组，求数组中的最小值。

要求：空间复杂度 $O(1)$，时间复杂度 $O(\log n)$。

示例：

```text
输入：[3, 4, 5, 1, 2]
返回值：1
```

数据范围：1 ≤ n ≤ 10000，数组中任意元素的值 0 ≤ val ≤ 10000。

在线刷题：[牛客网](https://www.nowcoder.com/practice/9f3231a991af4f55b95579b44b7a01ba)

## 刷题思路

旋转后数组分成前后两段升序序列，最小值就在第二段开头。用二分比较中间元素 `nums[mid]` 和最右元素 `nums[right]`：

- `nums[mid] > nums[right]`：最小值在右侧，`left = mid + 1`
- `nums[mid] < nums[right]`：最小值在左侧（或就是 mid），`right = mid`
- 相等：无法判断在哪一侧，只能 `right--` 缩小范围

循环结束时 `left === right`，指向最小值。

## 代码实现

::: code-tabs#min-number-in-rotate-array
@tab TS
@[code ts](@algorithm/sword-point/ts/二分查找/MinNumberInRotateArray.ts)

@tab JS
@[code js](@algorithm/sword-point/js/二分查找/MinNumberInRotateArray.js)

@tab C
@[code c](@algorithm/sword-point/c/二分查找/MinNumberInRotateArray.c)

@tab Java
@[code java](@algorithm/sword-point/java/二分查找/MinNumberInRotateArray.java)
:::

## 一些建议

- 有重复元素，必须保留 `nums[right] === nums[mid]` 时 `right--` 的分支，否则 `[1, 1, 1, 0, 1]` 这类用例会答错
- 有重复时最坏退化成 $O(n)$，和题目的 $O(\log n)$ 要求不冲突，这是重复值带来的固有代价
- 「非降序」包含相等的情况
