---
title: BM13 判断一个链表是否为回文结构
permalink: /solo-algorithm/interview-101/isPail.html
---

# BM13 判断一个链表是否为回文结构

## 题目描述

给定一个链表，请判断该链表是否为回文结构。回文是指该字符串正序逆序完全一致。

要求：空间复杂度 $O(1)$，时间复杂度 $O(n)$。

示例：

```text
输入：{1, 2, 1}
输出：true
```

数据范围：0 ≤ n ≤ 10⁵，链表中结点的值满足 0 ≤ val ≤ 10⁶。

![BM13 判断一个链表是否为回文结构示例](../images/isPail.png)

在线刷题：[牛客网](https://www.nowcoder.com/share/jump/8484115461694840858005)

## 刷题思路

要求 $O(1)$ 空间，用「找中点 + 反转后半段」：

1. 快慢指针找到链表中点
2. 从后半段开始反转
3. 两个指针分别从头和后半段开头逐个比较，全部相等则是回文

比较完可以再把后半段反转回去，恢复原链表。

## 代码实现

::: code-tabs#is-pail
@tab TS
@[code ts](@algorithm/interview-101/ts/链表/IsPail.ts)

@tab JS
@[code js](@algorithm/interview-101/js/链表/IsPail.js)

@tab C
@[code c](@algorithm/interview-101/c/链表/IsPail.c)

@tab Java
@[code java](@algorithm/interview-101/java/链表/IsPail.java)
:::

## 一些建议

- 牛客上的函数名是 `isPail`，不是 `isPalindrome`，提交时不要改签名
- 中点用快慢指针找比较稳，奇数长度时中间结点不影响比较
- 不考虑空间时把值拷进数组再双指针比较更简单，但这题考的是 $O(1)$ 空间写法
