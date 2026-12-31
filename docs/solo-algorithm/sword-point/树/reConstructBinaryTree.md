---
title: 重建二叉树
permalink: /solo-algorithm/sword-point/reconstruct-binary-tree.html
---

# 重建二叉树

## 题目描述

输入某二叉树的前序遍历和中序遍历的结果，请重建出该二叉树并返回它的根结点。假设输入的前序遍历和中序遍历的结果中都不含重复的数字。

示例：

```text
前序遍历：preorder = [1, 2, 4, 7, 3, 5, 6, 8]
中序遍历：inorder  = [4, 7, 2, 1, 5, 3, 8, 6]
```

重建后的二叉树根结点为 `1`。

数据范围：结点数 0 ≤ n ≤ 1000。

在线刷题：[牛客网](https://www.nowcoder.com/exam/oj/ta?tpId=13)

## 刷题思路

前序序列的第一个元素是根结点。在中序序列中找到根结点的位置，它左边是左子树的中序序列，右边是右子树的中序序列；根据左子树结点个数，可以在前序序列中切出左右子树的前序序列。然后递归构建左右子树。

在中序序列中查找根结点可以用 `Map` 预处理下标，把整体复杂度从 $O(n^2)$ 降到 $O(n)$。

## 代码实现

::: code-tabs#re-construct-binary-tree
@tab TS
@[code ts](@algorithm/sword-point/ts/树/ReConstructBinaryTree.ts)

@tab JS
@[code js](@algorithm/sword-point/js/树/ReConstructBinaryTree.js)

@tab C
@[code c](@algorithm/sword-point/c/树/ReConstructBinaryTree.c)

@tab Java
@[code java](@algorithm/sword-point/java/树/ReConstructBinaryTree.java)
:::

## 一些建议

- 参数顺序别写反：前序定根，中序切分左右子树
- 前序左子树的长度要和中序左子树一致，切片下标容易算错，写完用样例验证
- 前序和中序长度不一致，或根在中序里找不到时，返回 `null`
