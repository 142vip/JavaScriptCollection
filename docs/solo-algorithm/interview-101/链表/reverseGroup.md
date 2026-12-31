---
title: BM3 链表中的节点每k个一组翻转
permalink: /solo-algorithm/interview-101/reverseGroup.html
---

# BM3 链表中的节点每k个一组翻转

## 题目描述

将给出的链表中的结点每 k 个一组翻转，返回翻转后的链表。如果链表中的结点数不是 k 的倍数，将最后剩下的结点保持原样。

要求：

- 不能更改结点中的值，只能更改结点本身
- 空间复杂度 $O(1)$，时间复杂度 $O(n)$

示例：

```text
输入：{1, 2, 3, 4, 5}, 2
输出：{2, 1, 4, 3, 5}
```

在线刷题：[牛客网](https://www.nowcoder.com/exam/oj/ta?tpId=295)

## 刷题思路

分组处理，每组先判断长度是否够 k：

- 从当前组头开始向后数 k 个结点，不够 k 个直接把剩余部分接上，结束
- 够 k 个就把这一组整体反转，接到上一组的尾部
- 用哨兵结点统一第一组和其他组的处理

反转可以用迭代三指针，也可以像「区间反转」那样头插，两种都是 $O(1)$ 空间。

## 代码实现

::: code-tabs#reverse-group
@tab TS
@[code ts](@algorithm/interview-101/ts/链表/ReverseGroup.ts)

@tab JS
@[code js](@algorithm/interview-101/js/链表/ReverseGroup.js)

@tab C
@[code c](@algorithm/interview-101/c/链表/ReverseGroup.c)

@tab Java
@[code java](@algorithm/interview-101/java/链表/ReverseGroup.java)
:::

## 一些建议

- 最容易错的是最后不足 k 个的部分：不反转，原样接回
- 数长度时注意不要越过 `null`
- k 为 1 可以直接返回原链表；这题和「链表内指定区间反转」思路相通
