---
title: 数据流中的中位数
permalink: /solo-algorithm/sword-point/insert-get-median.html
---

# 数据流中的中位数

## 题目描述

如何得到一个数据流中的中位数？如果从数据流中读出奇数个数值，那么中位数就是所有数值排序之后位于中间的数值；如果读出偶数个数值，那么中位数就是排序之后中间两个数的平均值。

实现 `MedianFinder` 类：

- `insert(num)`：从数据流中读入一个整数
- `getMedian()`：返回当前数据流的中位数

示例：依次读入 `5, 2, 4`

```text
insert(5) -> getMedian() = 5
insert(2) -> getMedian() = 3.5
insert(4) -> getMedian() = 4
```

在线刷题：[牛客网](https://www.nowcoder.com/exam/oj/ta?tpId=13)

## 刷题思路

维护一个有序数组：插入时用二分查找定位，再用 `splice` 把元素放进去；取中位数时根据当前长度取中间一个或两个元素的平均值。

插入的复杂度是 $O(n)$（数组搬移），查询是 $O(1)$。数据量不大时这个方案足够；如果数据量达到十万级，就要用大顶堆存较小的一半、小顶堆存较大的一半，把插入降到 $O(\log n)$。

## 代码实现

::: code-tabs#insert-and-get-median
@tab TS
@[code ts](@algorithm/sword-point/ts/栈队列堆/InsertAndGetMedian.ts)

@tab JS
@[code js](@algorithm/sword-point/js/栈队列堆/InsertAndGetMedian.js)

@tab C
@[code c](@algorithm/sword-point/c/栈队列堆/InsertAndGetMedian.c)

@tab Java
@[code java](@algorithm/sword-point/java/栈队列堆/InsertAndGetMedian.java)
:::

## 一些建议

- `splice` 中间插入要搬移元素，不能当作 $O(\log n)$，面试问复杂度时要如实说明
- 查询前先判断数据流为空，避免访问 `nums[-1]`
- 双堆方案要维持两个堆大小差不超过 1，插入后按堆顶调整，容易写错；先保证有序数组的正确性再优化
