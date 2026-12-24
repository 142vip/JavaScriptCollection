---
title: 二叉树的镜像
permalink: /solo-algorithm/sword-point/mirror-tree.html
---

# 二叉树的镜像

## 题目链接

- [牛客网](https://www.nowcoder.com/exam/oj/ta?tpId=13)

## 题目描述

操作给定的二叉树，将其变换为源二叉树的镜像：即交换每个结点的左右子树。

示例：

```text
输入：
    1
   / \
  2   3
 /     \
4       5

输出：
    1
   / \
  3   2
       \
        4
```

实际输出为交换每个结点左右孩子后的树。

## 刷题思路

递归到左右子树分别完成镜像，再交换当前结点的 `left` 和 `right`。也可以先交换左右孩子，再递归处理两侧，两种顺序结果一样。

时间复杂度 O(n)，额外空间是递归栈 O(h)。

## 代码实现

### JavaScript

@[code js](@algorithm/sword-point/js/树/mirror.js)

### TypeScript

@[code ts](@algorithm/sword-point/ts/树/mirror.ts)

## 一些建议

- 函数返回处理后的根结点，方便调用方拿到新根（根结点本身不会变）
- 每个结点都要交换左右指针，不能只处理根结点
- 迭代写法用队列做层序遍历，出队一个就交换它的左右孩子，代码比递归长一些
