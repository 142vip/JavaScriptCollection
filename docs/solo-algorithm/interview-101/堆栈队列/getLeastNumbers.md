---
title: BM46 最小的K个数
permalink: /solo-algorithm/interview-101/getLeastNumbers.html
---

# BM46 最小的K个数

## 题目描述

给定一个长度为 n 的数组 input 和一个整数 k，找出数组中最小的 k 个数并返回（结果升序排列）。

要求：空间复杂度 $O(k)$，时间复杂度 $O(n \log k)$。

示例：

```text
输入：[4, 5, 1, 6, 2, 7, 3, 8], 4
输出：[1, 2, 3, 4]
```

在线刷题：[牛客网](https://www.nowcoder.com/exam/oj/ta?tpId=295)

## 刷题思路

用大小为 k 的大顶堆维护当前最小的 k 个数：

- 堆未满时，直接把元素插入并上浮调整
- 堆满之后，如果新元素比堆顶（当前 k 个里的最大值）小，就用它替换堆顶并下沉调整
- 遍历完成后，堆里就是最小的 k 个数，最后升序排序返回

## 代码实现

::: code-tabs#get-least-numbers
@tab TS
@[code ts](@algorithm/interview-101/ts/堆栈队列/GetLeastNumbers.ts)

@tab JS
@[code js](@algorithm/interview-101/js/堆栈队列/GetLeastNumbers.js)

@tab C
@[code c](@algorithm/interview-101/c/堆栈队列/GetLeastNumbers.c)

@tab Java
@[code java](@algorithm/interview-101/java/堆栈队列/GetLeastNumbers.java)
:::

## 一些建议

- 要维护大顶堆而不是小顶堆，堆顶是当前 k 个数中最大的，新元素和堆顶比较就能决定是否替换
- `k <= 0` 或 `k > input.length` 直接返回空数组
- 快速选择平均 $O(n)$ 也可以，但堆的写法更容易在面试里写对
