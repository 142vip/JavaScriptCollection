---
title: BM54 三数之和
permalink: /solo-algorithm/interview-101/threeSum.html
---

# BM54 三数之和

## 题目描述

给出一个有 n 个元素的数组 num，判断数组中是否存在三个元素 a、b、c 使得 `a + b + c = 0`，请找出所有和为 0 且不重复的三元组，按字典序排列。

要求：空间复杂度 $O(n)$，时间复杂度 $O(n^2)$。

示例：

```text
输入：[-1, 0, 1, 2, -1, -4]
输出：[[-1, -1, 2], [-1, 0, 1]]

输入：[1, 2, 3]
输出：[]
```

在线刷题：[牛客网](https://www.nowcoder.com/exam/oj/ta?tpId=295)

## 刷题思路

排序 + 固定一个数 + 双指针：

- 先将数组升序排序，方便去重和移动指针
- 固定下标 `i` 作为第一个数，如果 `nums[i]` 与上一个数相同就跳过，避免重复三元组
- 用 `left = i + 1`、`right = n - 1` 双指针向中间靠拢：
  - 三数之和为 0：记录答案，左右指针分别跳过重复元素后同时内移
  - 和小于 0：左指针右移让和变大
  - 和大于 0：右指针左移让和变小

## 代码实现

::: code-tabs#three-sum
@tab TS
@[code ts](@algorithm/interview-101/ts/哈希/ThreeSum.ts)

@tab JS
@[code js](@algorithm/interview-101/js/哈希/ThreeSum.js)

@tab C
@[code c](@algorithm/interview-101/c/哈希/ThreeSum.c)

@tab Java
@[code java](@algorithm/interview-101/java/哈希/ThreeSum.java)
:::

## 一些建议

- 核心是三处去重，一处都不能漏：固定的 `i`、找到答案后的左指针、右指针
- 先复制数组再排序，避免修改调用方原数组
- 三个数全为 0 时，上面的逻辑同样会输出 `[[0, 0, 0]]`
