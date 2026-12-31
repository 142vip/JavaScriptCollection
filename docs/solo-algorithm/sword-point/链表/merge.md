---
title: 合并两个排序的链表
permalink: /solo-algorithm/sword-point/merge-sort-link.html
---

# 合并两个排序的链表

## 题目描述

输入两个递增排序的链表，合并这两个链表并使新链表中的结点仍然是按递增排序的，返回合并后的链表头结点。

示例：

```text
输入：{1, 3, 5}, {2, 4, 6}
输出：{1, 2, 3, 4, 5, 6}
```

数据范围：0 ≤ 链表长度 ≤ 1000。

在线刷题：[牛客网](https://www.nowcoder.com/exam/oj/ta?tpId=13)

## 刷题思路

创建一个哨兵结点 `dummy`，用指针挨个比较两个链表的头结点，把较小者接到结果链表末尾；某个链表走完后，把另一个链表剩下的部分整段接上即可。

哨兵结点能避免单独处理「结果是空链表」和「头结点变化」的情况，代码更短，也不容易在边界上出错。

## 代码实现

::: code-tabs#merge
@tab TS
@[code ts](@algorithm/sword-point/ts/链表/Merge.ts)

@tab JS
@[code js](@algorithm/sword-point/js/链表/Merge.js)

@tab C
@[code c](@algorithm/sword-point/c/链表/Merge.c)

@tab Java
@[code java](@algorithm/sword-point/java/链表/Merge.java)
:::

## 一些建议

- 比较用 `<=` 而不是 `<`，相等时先取第一个链表的结点，结果稳定，也避免漏接结点
- 链表题不要新建结点拷贝值，直接串接原结点更省内存
