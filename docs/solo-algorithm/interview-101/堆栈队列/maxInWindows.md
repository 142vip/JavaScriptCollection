---
title: BM45 滑动窗口的最大值
permalink: /solo-algorithm/interview-101/maxInWindows.html
---

# BM45 滑动窗口的最大值

## 题目链接

- [牛客网](https://www.nowcoder.com/exam/oj/ta?tpId=295)

## 题目描述

给定一个长度为 n 的数组 num 和一个窗口大小 size，窗口从数组的最左侧移动到最右侧，每次向右滑动一个位置。求出每个窗口里的最大值。

要求：空间复杂度 O(n)，时间复杂度 O(n)。

示例：

```text
输入：[2, 3, 4, 2, 6, 2, 5, 1], 3
输出：[4, 4, 6, 6, 6, 5]
```

## 刷题思路

使用单调递减双端队列保存「可能是当前窗口最大值」的下标：

- 新元素入队前，把队尾所有小于等于它的元素弹出（它们不可能再成为最大值）
- 当前下标入队
- 如果队头下标已经滑出窗口（`<= i - size`），把它移出队头
- 从第 `size - 1` 个元素开始，队头下标对应的值就是当前窗口最大值

## 代码实现

### JavaScript

@[code js](@algorithm/interview-101/js/堆栈队列/maxInWindows.js)

### TypeScript

@[code ts](@algorithm/interview-101/ts/堆栈队列/maxInWindows.ts)

## 一些建议

- 队列存下标而不是值，才能判断元素是否滑出窗口
- `size <= 0` 或窗口比数组大时直接返回空数组，避免越界
- 比较用 `<=` 弹出队尾，相等时只保留后面的下标，让它在窗口里留得更久
