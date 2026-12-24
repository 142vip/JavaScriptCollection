---
title: 二叉树的深度
permalink: /solo-algorithm/sword-point/tree-depth.html
---

# 二叉树的深度

## 题目链接

- [牛客网](https://www.nowcoder.com/share/jump/8484115461699857221284)

## 题目描述

输入一棵二叉树，求该树的深度。深度是从根结点到叶子结点最长路径上的结点数。

示例：

```text
输入：{1, 2, 3, 4}
输出：3（路径 1 -> 2 -> 4）
```

数据范围：结点数 0 ≤ n ≤ 10000。

![二叉树的深度示例](../images/treeDepth.png)

## 刷题思路

递归计算左右子树的深度，取较大值加 1。空树深度为 0。

也可以层序遍历统计层数，和「把二叉树打印成多行」同一套逻辑，只是不收集结点值。

## 代码实现

### JavaScript

@[code js](@algorithm/sword-point/js/树/treeDepth.js)

### TypeScript

@[code ts](@algorithm/sword-point/ts/树/treeDepth.ts)

## 一些建议

- 递归终止条件是空结点返回 0，不要写成 1，否则每层多算
- 题目问的是结点数不是边数，根结点单独一层，深度至少为 1
- 树特别深时注意递归栈溢出，数据量大可改成层序遍历迭代
