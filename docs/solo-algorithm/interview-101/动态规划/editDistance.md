---
title: BM75 编辑距离(一)
permalink: /solo-algorithm/interview-101/editDistance.html
---

# BM75 编辑距离(一)

## 题目描述

给定两个字符串 str1 和 str2，可以将 str1 进行以下三种操作：

- 插入一个字符
- 删除一个字符
- 替换一个字符

请计算将 str1 转换成 str2 所需的最少操作次数。

要求：空间复杂度 $O(mn)$，时间复杂度 $O(mn)$。

示例：

```text
输入："nowcoder", "new"
输出：6
```

在线刷题：[牛客网](https://www.nowcoder.com/exam/oj/ta?tpId=295)

## 刷题思路

定义 `dp[i][j]` 为把 str1 的前 i 个字符变成 str2 的前 j 个字符的最少操作数：

- 初始化：`dp[i][0] = i`（删除 i 个字符），`dp[0][j] = j`（插入 j 个字符）
- 字符相同：不需要操作，`dp[i][j] = dp[i - 1][j - 1]`
- 字符不同：可以在三种操作里取最小：
  - 替换：`dp[i - 1][j - 1] + 1`
  - 删除：`dp[i - 1][j] + 1`
  - 插入：`dp[i][j - 1] + 1`

## 代码实现

::: code-tabs#edit-distance
@tab TS
@[code ts](@algorithm/interview-101/ts/动态规划/EditDistance.ts)

@tab JS
@[code js](@algorithm/interview-101/js/动态规划/EditDistance.js)

@tab C
@[code c](@algorithm/interview-101/c/动态规划/EditDistance.c)

@tab Java
@[code java](@algorithm/interview-101/java/动态规划/EditDistance.java)
:::

## 一些建议

- 第一行第一列不能漏：`dp[i][0] = i`、`dp[0][j] = j`，表示变成空串要删除或插入的次数
- 字符相同时直接继承左上角，不加 1
