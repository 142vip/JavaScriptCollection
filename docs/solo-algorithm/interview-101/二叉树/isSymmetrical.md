---
title: BM31 对称的二叉树
permalink: /solo-algorithm/interview-101/isSymmetrical.html
---

# BM31 对称的二叉树

## 题目链接

- [牛客网](https://www.nowcoder.com/exam/oj/ta?tpId=295)

## 题目描述

给定一棵二叉树，判断它是否是对称的。对称是指这棵二叉树和它自己的镜像完全一样。

要求：空间复杂度 O(1)（不计递归栈），时间复杂度 O(n)。

示例：

```text
输入：{1, 2, 2, 3, 4, 4, 3}
输出：true
```

## 刷题思路

写一个辅助函数比较两棵树是否互为镜像：

- 都为空返回 `true`，一个为空返回 `false`
- 根结点值不同返回 `false`
- 递归比较 `a.left` 与 `b.right`、`a.right` 与 `b.left`

主函数只需要把根结点的左右子树拿来比较。

## 代码实现

### JavaScript

@[code js](@algorithm/interview-101/js/二叉树/isSymmetrical.js)

### TypeScript

@[code ts](@algorithm/interview-101/ts/二叉树/isSymmetrical.ts)

## 一些建议

- 递归必须交叉比较（左对右、右对左），写成同侧比较就变成了判断两棵子树相等
- 空树视为对称；与剑指 Offer 的「对称的二叉树」是同一题
