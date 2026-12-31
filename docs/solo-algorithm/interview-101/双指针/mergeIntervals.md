---
title: BM89 合并区间
permalink: /solo-algorithm/interview-101/mergeIntervals.html
---

# BM89 合并区间

## 题目描述

给出一组区间，请合并所有重叠的区间。请保证合并后的区间按区间起点升序排列。

要求：空间复杂度 $O(n)$，时间复杂度 $O(n \log n)$。

示例：

```text
输入：[[10, 30], [20, 60], [80, 100], [150, 180]]
输出：[[10, 60], [80, 100], [150, 180]]
```

在线刷题：[牛客网](https://www.nowcoder.com/exam/oj/ta?tpId=295)

## 刷题思路

- 先把区间按起点升序排序
- 把第一个区间放入结果集，遍历后续区间
- 如果当前区间起点 `<=` 结果集最后一个区间的终点，说明有重叠，更新最后一个区间的终点为两者的较大值
- 否则说明没有重叠，把当前区间加入结果集

## 代码实现

::: code-tabs#merge-intervals
@tab TS
@[code ts](@algorithm/interview-101/ts/双指针/MergeIntervals.ts)

@tab JS
@[code js](@algorithm/interview-101/js/双指针/MergeIntervals.js)

@tab C
@[code c](@algorithm/interview-101/c/双指针/MergeIntervals.c)

@tab Java
@[code java](@algorithm/interview-101/java/双指针/MergeIntervals.java)
:::

## 一些建议

- 必须传比较函数按起点 `a[0] - b[0]` 排序，直接 `sort()` 会按字符串比较
- 重叠判断用 `<=`，`[1, 3]` 和 `[3, 5]` 端点相接时也要合并
- 压入结果时用 `[...interval]` 复制，避免修改原数组
