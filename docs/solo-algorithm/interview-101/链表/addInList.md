---
title: BM11 链表相加(二)
permalink: /solo-algorithm/interview-101/addList.html
---

# BM11 链表相加(二)

## 题目描述

假设链表中每一个结点的值都在 0 到 9 之间，那么链表整体就可以代表一个整数。给定两个这种链表，请生成代表两个整数相加值的结果链表。

要求：

- 链表中的数字都是 0 到 9，且链表中的数字均不是 0（除结果外）
- 不能修改原链表中的结点值
- 返回相加结果链表的头结点

示例：

```text
输入：{9, 3, 7}, {6, 3}
输出：{1, 0, 0, 0}
```

示例说明：链表代表 937 和 63，相加得 1000。

数据范围：0 ≤ n, m ≤ 10⁵。

![BM11 链表相加(二)示例](../images/addInList.png)

在线刷题：[牛客网](https://www.nowcoder.com/share/jump/8484115461694840620281)

## 刷题思路

链表头是高位，按位相加要从低位开始，所以先把两个链表反转，再像做竖式加法一样从头遍历：

- 每一位的和为 `a + b + carry`
- 当前位保留 `sum % 10`，进位为 `Math.floor(sum / 10)`
- 两条链表都走完后，如果还有进位，再补一个结点

最后把结果链表再次反转，得到高位在前的顺序。

## 代码实现

::: code-tabs#add-in-list
@tab TS
@[code ts](@algorithm/interview-101/ts/链表/AddInList.ts)

@tab JS
@[code js](@algorithm/interview-101/js/链表/AddInList.js)

@tab C
@[code c](@algorithm/interview-101/c/链表/AddInList.c)

@tab Java
@[code java](@algorithm/interview-101/java/链表/AddInList.java)
:::

## 一些建议

- 进位要等两条链表都走完再判断，只判断一次会漏掉最高位进位，比如 `9 + 1 = 10`
- `carry` 最大为 1，`sum` 写成 `(a ? a.val : 0) + (b ? b.val : 0) + carry`
- 实现会修改传入链表的指针，要求不改动原链表就先复制再反转
