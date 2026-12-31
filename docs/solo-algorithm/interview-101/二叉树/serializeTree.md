---
title: BM39 序列化二叉树
permalink: /solo-algorithm/interview-101/serializeTree.html
---

# BM39 序列化二叉树

## 题目描述

请实现两个函数，分别用来序列化和反序列化二叉树。序列化是把一棵二叉树按照某种遍历方式的结果以某种格式保存为字符串，从而使得内存中建立起来的二叉树可以持久保存；反序列化是根据序列化的字符串重构出相同的二叉树。

本题约定：使用前序遍历顺序序列化，结点之间用逗号分隔，空结点用 `#` 表示。

要求：序列化与反序列化的时间复杂度均为 $O(n)$。

示例：

```text
输入：{1, 2, 3, #, #, 4, 5}
序列化结果：1,2,#,#,3,4,#,#,5,#,#
反序列化后与原树一致
```

在线刷题：[牛客网](https://www.nowcoder.com/exam/oj/ta?tpId=295)

## 刷题思路

序列化时按前序遍历输出：

- 空结点输出 `#`
- 非空结点输出 `val`，再依次拼接左子树、右子树的序列化结果

反序列化时维护一个下标 `index`：

- 每次从 `values` 中取一个值并让 `index` 后移
- 取到 `#` 返回 `null`
- 否则创建结点，然后递归构建左子树、右子树

## 代码实现

::: code-tabs#serialize-tree
@tab TS
@[code ts](@algorithm/interview-101/ts/二叉树/SerializeTree.ts)

@tab JS
@[code js](@algorithm/interview-101/js/二叉树/SerializeTree.js)

@tab C
@[code c](@algorithm/interview-101/c/二叉树/SerializeTree.c)

@tab Java
@[code java](@algorithm/interview-101/java/二叉树/SerializeTree.java)
:::

## 一些建议

- 序列化保留了空结点的位置，前序遍历就能唯一确定一棵二叉树，这是能反序列化的前提
- 递归构建时 `index` 必须放在外部或对象属性上，按值传递会导致左右子树的读取位置错乱
