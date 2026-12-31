---
title: BM56 有重复项数字的全排列
permalink: /solo-algorithm/interview-101/permuteUnique.html
---

# BM56 有重复项数字的全排列

## 题目描述

给出一组可能包含重复项的数字，返回该组数字的所有排列，结果按字典序排列且不能有重复的排列。

要求：空间复杂度 $O(n!)$，时间复杂度 $O(n! \times n)$。

示例：

```text
输入：[1, 1, 2]
输出：[[1, 1, 2], [1, 2, 1], [2, 1, 1]]
```

在线刷题：[牛客网](https://www.nowcoder.com/exam/oj/ta?tpId=295)

## 刷题思路

在普通全排列的回溯基础上加两步去重：

- 先对数组排序，让相同的数字相邻
- 遍历时如果 `sorted[i] === sorted[i - 1]` 且前一个相同数字本轮还没被使用（`!used[i - 1]`），说明当前分支会和前一个分支产生重复排列，直接跳过

其余逻辑与无重复项全排列一致：选择、递归、撤销。

## 代码实现

::: code-tabs#permute-unique
@tab TS
@[code ts](@algorithm/interview-101/ts/递归回溯/PermuteUnique.ts)

@tab JS
@[code js](@algorithm/interview-101/js/递归回溯/PermuteUnique.js)

@tab C
@[code c](@algorithm/interview-101/c/递归回溯/PermuteUnique.c)

@tab Java
@[code java](@algorithm/interview-101/java/递归回溯/PermuteUnique.java)
:::

## 一些建议

- `!used[i - 1]` 容易写反：它表示同一层里前一个相同数字还没被选过，此时选当前元素会和选前一个产生重复排列，要跳过
- 也可以把结果放进 `Set` 去重，复杂度更高，不推荐
