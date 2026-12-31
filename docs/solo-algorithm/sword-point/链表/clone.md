---
title: 复杂链表的复制
permalink: /solo-algorithm/sword-point/clone-link.html
---

# 复杂链表的复制

## 题目描述

输入一个复杂链表（每个结点有结点值 `label`，以及两个指针：`next` 指向下一个结点，`random` 指向链表中任意一个结点或 `null`），返回该链表的深拷贝。

要求：拷贝后的链表不能引用原链表中的任何结点，并且原链表结构不能被破坏。

![复杂链表的复制示例](../images/cloneLinkList.png)

在线刷题：[牛客网](https://www.nowcoder.com/share/jump/8484115461699847247819)

## 刷题思路

用哈希表记录「原结点 -> 新结点」的映射：第一遍遍历原链表，为每个结点创建一个 `label` 相同的新结点；第二遍遍历时，通过哈希表把新结点的 `next` 和 `random` 指向对应的新结点。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。如果要求 $O(1)$ 空间，可以在原链表每个结点后插入一个复制结点，先把 `random` 连好，再把链表拆成原链表和复制链表两条。

## 代码实现

::: code-tabs#clone
@tab TS
@[code ts](@algorithm/sword-point/ts/链表/Clone.ts)

@tab JS
@[code js](@algorithm/sword-point/js/链表/Clone.js)

@tab C
@[code c](@algorithm/sword-point/c/链表/Clone.c)

@tab Java
@[code java](@algorithm/sword-point/java/链表/Clone.java)
:::

## 一些建议

- `random` 可能指向任意结点或 `null`，为 `null` 时不能去查哈希表，要单独判空
- 哈希表方案更好写，也不容易破坏原链表；面试先讲清思路，再决定是否写 $O(1)$ 空间版本
- 测试时检查复制链表每个结点 `label` 相同，`next`/`random` 指向新结点而不是原结点
