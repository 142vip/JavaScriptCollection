---
title: BM19 寻找峰值
permalink: /solo-algorithm/interview-101/findPeak.html
---

# BM19 寻找峰值

## 题目描述

给定一个长度为 n 的数组 `nums`，找到其中的峰值并返回其下标。峰值元素是指其值严格大于左右相邻值的元素，数组两端以外的元素视为负无穷。数组可能包含多个峰值，返回任意一个即可。

要求：时间复杂度 $O(\log n)$，空间复杂度 $O(1)$。

示例：

```text
输入：[1, 2, 3, 1]
输出：2
```

在线刷题：[牛客网](https://www.nowcoder.com/exam/oj/ta?tpId=295)

## 刷题思路

二分的依据是：如果 `nums[mid] < nums[mid + 1]`，说明右侧在上升，那么右半区间一定存在峰值；否则 `nums[mid] > nums[mid + 1]`，峰值在左半区间或者就是 `mid` 本身。

因此可以不断把区间收缩到有峰值的一侧，区间只剩一个元素时，它就是峰值。

## 代码实现

::: code-tabs#find-peak
@tab TS
@[code ts](@algorithm/interview-101/ts/二分查找/FindPeak.ts)

@tab JS
@[code js](@algorithm/interview-101/js/二分查找/FindPeak.js)

@tab C
@[code c](@algorithm/interview-101/c/二分查找/FindPeak.c)

@tab Java
@[code java](@algorithm/interview-101/java/二分查找/FindPeak.java)
:::

## 一些建议

- 题目保证存在峰值，`mid` 最大为 `right - 1`，访问 `nums[mid + 1]` 不会越界
- 不要用 `nums[mid] > nums[mid - 1] && nums[mid] > nums[mid + 1]` 判断峰值，那样会退化成线性扫描
- 与 BM17 的区别在于判断条件从「和目标值比」换成了「和相邻元素比」
