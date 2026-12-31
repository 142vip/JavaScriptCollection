---
title: BM55 没有重复项数字的全排列
permalink: /solo-algorithm/interview-101/permute.html
---

# BM55 没有重复项数字的全排列

## 题目描述

给出一组互不相同的数字，返回该组数字的所有排列（按字典序排列）。

要求：空间复杂度 $O(n!)$，时间复杂度 $O(n!)$。

示例：

```text
输入：[1, 2, 3]
输出：[[1, 2, 3], [1, 3, 2], [2, 1, 3], [2, 3, 1], [3, 1, 2], [3, 2, 1]]
```

在线刷题：[牛客网](https://www.nowcoder.com/exam/oj/ta?tpId=295)

## 刷题思路

标准的回溯模板：

- 维护当前路径 `path` 和元素使用标记 `used`
- 当 `path.length === nums.length` 时，把 `path` 的副本加入结果
- 每一层遍历所有元素，跳过已使用的数字，选择它、递归、再回溯撤销选择

## 代码实现

::: code-tabs#permute
@tab TS
@[code ts](@algorithm/interview-101/ts/递归回溯/Permute.ts)

@tab JS
@[code js](@algorithm/interview-101/js/递归回溯/Permute.js)

@tab C
@[code c](@algorithm/interview-101/c/递归回溯/Permute.c)

@tab Java
@[code java](@algorithm/interview-101/java/递归回溯/Permute.java)
:::

## 一些建议

- 收集结果必须 `result.push([...path])` 复制一份，直接 push `path` 会让所有结果指向同一个数组
- 输入不含重复元素，不用去重
- 想按字典序输出可以先给输入排序
