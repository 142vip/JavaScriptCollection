---
title: BM2 链表内指定区间反转
permalink: /solo-algorithm/interview-101/reverseBetween.html
---

# BM2 链表内指定区间反转

## 题目描述

将一个结点数为 size 的链表 `head` 反转其中的第 m 个结点到第 n 个结点，要求时间复杂度 $O(n)$，空间复杂度 $O(1)$。

示例：

```text
输入：{1, 2, 3, 4, 5}, 2, 4
输出：{1, 4, 3, 2, 5}
```

数据范围：1 ≤ size ≤ 1000，1 ≤ m ≤ n ≤ size。

![BM2 链表内指定区间反转示例](../images/reverseBetween.png)

在线刷题：[牛客网](https://www.nowcoder.com/share/jump/8484115461694574050421)

## 刷题思路

加一个哨兵结点 `dummy` 指向 `head`，方便处理 m = 1 的情况。先找到第 m 个结点的前驱 `prev`，再对区间内的 n - m + 1 个结点做「头插式」反转：

- 每次把 `prev.next` 后面的结点摘下来，插到 `prev.next` 的位置
- 重复 n - m 次后，区间就反转过来了

整个过程只改指针，不需要再拆分链表。

## 代码实现

::: code-tabs#reverse-between
@tab TS
@[code ts](@algorithm/interview-101/ts/链表/ReverseBetween.ts)

@tab JS
@[code js](@algorithm/interview-101/js/链表/ReverseBetween.js)

@tab C
@[code c](@algorithm/interview-101/c/链表/ReverseBetween.c)

@tab Java
@[code java](@algorithm/interview-101/java/链表/ReverseBetween.java)
:::

## 一些建议

- 用哨兵结点后返回 `dummy.next`，m = 1 时不用特判
- 循环次数是 `n - m`，不是区间长度
- 也可以把区间拆出来反转再接回去，逻辑直观但代码更长；头插法写起来紧凑，画图就能看清
