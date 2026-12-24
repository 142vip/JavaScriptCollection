---
title: BM17 二分查找-I
permalink: /solo-algorithm/interview-101/binarySearch.html
---

# BM17 二分查找-I

## 题目链接

- [牛客网](https://www.nowcoder.com/exam/oj/ta?tpId=295)

## 题目描述

给定一个长度为 n 的升序数组 `nums` 和一个目标值 `target`，在数组中查找 `target` 是否存在，存在则返回其下标（下标从 0 开始），不存在返回 -1。

要求：时间复杂度 O(log n)，空间复杂度 O(1)。

示例：

```text
输入：[-1, 0, 3, 4, 6, 10, 13, 14], 13
输出：6
```

数据范围：1 ≤ n ≤ 10⁵，数组中的元素互不相同。

## 刷题思路

标准的闭区间二分：`left`、`right` 分别指向当前搜索区间的左右端点，每次取中点 `mid` 与 `target` 比较：

- 相等直接返回 `mid`
- `nums[mid] < target`，答案只可能在右半区间，`left = mid + 1`
- `nums[mid] > target`，答案只可能在左半区间，`right = mid - 1`

当 `left > right` 时区间为空，说明不存在，返回 -1。

## 代码实现

### JavaScript

@[code js](@algorithm/interview-101/js/二分查找/binarySearch.js)

### TypeScript

@[code ts](@algorithm/interview-101/ts/二分查找/binarySearch.ts)

## 一些建议

- `mid` 用 `left + Math.floor((right - left) / 2)` 计算，避免 `left + right` 溢出
- 循环条件是 `left <= right`，对应闭区间，收缩边界时必须 `±1`，否则区间不缩小会死循环
- 这是最基础的二分模板，旋转数组、寻找峰值都是在它的判断条件上改出来的
