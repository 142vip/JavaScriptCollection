---
title: 链表中环的入口结点
permalink: /solo-algorithm/sword-point/entry-loop-node.html
---

# 链表中环的入口结点

## 题目链接

- [牛客网](https://www.nowcoder.com/share/jump/8484115461699847061818)

## 题目描述

给一个长度为 n 的链表，若其中包含环，请找出该链表的环的入口结点，否则返回 `null`。

要求：空间复杂度 O(1)，时间复杂度 O(n)。

示例：链表 `1 -> 2 -> 3 -> 4 -> 5`，其中结点 5 指向结点 3，则环的入口结点是结点 3。

![链表中环的入口结点示例](../images/entryNodeOfLoop.png)

## 刷题思路

用快慢指针判断是否有环：快指针每次走两步，慢指针每次走一步，有环时两者一定会在环内相遇。

相遇后，令一个指针回到头结点，另一个指针留在相遇位置，两个指针每次都走一步，再次相遇的位置就是环的入口。原理是「头到入口的距离」等于「相遇点到入口的距离」，画图推一遍就能记住。

## 代码实现

### JavaScript

@[code js](@algorithm/sword-point/js/链表/entryNodeOfLoop.js)

### TypeScript

@[code ts](@algorithm/sword-point/ts/链表/entryNodeOfLoop.ts)

## 一些建议

- 判环条件 `fast !== null && fast.next !== null`，少了后一个在链尾会抛异常
- 相遇后一个指针回表头，两个都一次走一步，一定在入口相遇，不用额外记录步数
- 用 `Set` 记录访问过的结点也能 O(n) 空间解，但牛客要求 O(1) 空间
