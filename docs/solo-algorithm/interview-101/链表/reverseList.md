---
title: BM1 反转链表
permalink: /solo-algorithm/interview-101/reverseList.html
---

# BM1 反转链表

## 题目描述

给定一个单链表的头结点 `pHead`（长度为 n），反转该链表后，返回新链表的头结点。

要求：空间复杂度 $O(1)$，时间复杂度 $O(n)$。

示例：

```text
输入：{1, 2, 3}
输出：{3, 2, 1}
```

数据范围：0 ≤ n ≤ 1000，结点的值满足 0 ≤ val ≤ 1000。

![BM1 反转链表示例](../images/reverseList.png)

在线刷题：[牛客网](https://www.nowcoder.com/practice/75e878df47f24fdc9dc3e400ec6058ca)

## 刷题思路

用三个指针 `prev`、`current`、`next` 原地反转：

- `next` 先暂存 `current.next`，避免断链后找不到后续结点
- 把 `current.next` 指向 `prev`
- `prev` 和 `current` 各向后移动一位

`current` 走到 `null` 时，`prev` 就是新链表的头结点。

## 代码实现

::: code-tabs#reverse-list
@tab TS
@[code ts](@algorithm/interview-101/ts/链表/ReverseList.ts)

@tab JS
@[code js](@algorithm/interview-101/js/链表/ReverseList.js)

@tab C
@[code c](@algorithm/interview-101/c/链表/ReverseList.c)

@tab Java
@[code java](@algorithm/interview-101/java/链表/ReverseList.java)
:::

## 一些建议

- 三个指针的移动顺序是唯一的坑：先保存后继再改指针
- 空链表直接返回 `null`
- 递归写法只有三行，但链表长度到 10⁵ 时有栈溢出风险
