---
title: 最小的k个数
permalink: /solo-algorithm/sword-point/get-least-num.html
---

# 最小的k个数

## 题目描述

给定一个长度为 n 的可能有重复值的数组，找出其中不去重的最小的 k 个数。

例如数组元素是 `4, 5, 1, 6, 2, 7, 3, 8`，最小的 4 个数字是 `1, 2, 3, 4`（顺序不限）。

数据范围：0 ≤ k, n ≤ 10000，数组中每个数的大小 0 ≤ val ≤ 1000。

要求：空间复杂度 $O(n)$，时间复杂度 $O(n\log k)$。

在线刷题：[牛客网](https://www.nowcoder.com/practice/6a296eb82cf844ca8539b57c23e6e9bf)

## 刷题思路

先排序再取前 k 个是最省事的写法，复杂度 $O(n\log n)$，在 n ≤ 10000 时完全够用。

如果按题目给出的 $O(n\log k)$ 要求来写，用一个大小为 k 的大顶堆：遍历数组，堆未满时直接放入；堆满后，只有当前值比堆顶小才替换堆顶并调整堆。遍历结束后堆里的就是最小的 k 个数，堆里顺序不要求，可以直接返回。

## 代码实现

::: code-tabs#get-least-numbers
@tab TS
@[code ts](@algorithm/sword-point/ts/栈队列堆/GetLeastNumbers.ts)

@tab JS
@[code js](@algorithm/sword-point/js/栈队列堆/GetLeastNumbers.js)

@tab C
@[code c](@algorithm/sword-point/c/栈队列堆/GetLeastNumbers.c)

@tab Java
@[code java](@algorithm/sword-point/java/栈队列堆/GetLeastNumbers.java)
:::

## 一些建议

- 题目说返回顺序任意，不用再排序，除非想让输出稳定便于比对
- k 为 0 返回空数组，k 大于数组长度返回整个数组
- JS 没有内置堆，要用得自己写 `push`/`pop` 和 `siftDown`；面试先讲清排序解法，再提堆的优化
