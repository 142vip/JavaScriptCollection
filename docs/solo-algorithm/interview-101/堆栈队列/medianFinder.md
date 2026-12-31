---
title: BM48 数据流中的中位数
permalink: /solo-algorithm/interview-101/medianFinder.html
---

# BM48 数据流中的中位数

## 题目描述

如何得到一个数据流中的中位数？如果从数据流中读出奇数个数值，那么中位数就是所有数值排序之后位于中间的数值；如果从数据流中读出偶数个数值，那么中位数就是所有数值排序之后中间两个数的平均值。

要求：实现 `insert(num)` 插入数字和 `getMedian()` 获取中位数两个方法。

示例：

```text
输入：["insert", "insert", "getMedian", "insert", "getMedian"]
参数：[[5], [2], [], [3], []]
输出：[null, null, 3.5, null, 3]
```

在线刷题：[牛客网](https://www.nowcoder.com/exam/oj/ta?tpId=295)

## 刷题思路

维护一个有序数组，利用二分查找定位插入位置：

- `insert` 用二分查找找到第一个大于等于 `num` 的位置，用 `splice` 插入，保持数组有序
- 数组长度为奇数时，中位数是下标为 `(length - 1) / 2` 的元素
- 数组长度为偶数时，中位数是中间两个元素的平均值

## 代码实现

::: code-tabs#median-finder
@tab TS
@[code ts](@algorithm/interview-101/ts/堆栈队列/MedianFinder.ts)

@tab JS
@[code js](@algorithm/interview-101/js/堆栈队列/MedianFinder.js)

@tab C
@[code c](@algorithm/interview-101/c/堆栈队列/MedianFinder.c)

@tab Java
@[code java](@algorithm/interview-101/java/堆栈队列/MedianFinder.java)
:::

## 一些建议

- 经典最优解是大顶堆 + 小顶堆各维护一半元素，插入 $O(\log n)$、取中位数 $O(1)$
- 有序数组写法插入是 $O(n)$，数据量不大时更简洁，也不容易写错
- `getMedian` 返回 `number`：奇数长度取中间值，偶数长度取平均，结果可能是小数
