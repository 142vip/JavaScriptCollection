---
title: 序列化二叉树
permalink: /solo-algorithm/sword-point/serialize-tree.html
---

# 序列化二叉树

## 题目描述

请实现两个函数，分别用来序列化和反序列化二叉树。

- `serialize(root)`：把一棵二叉树序列化成字符串
- `deserialize(data)`：根据字符串还原出原来的二叉树

序列化格式可以自行定义，只需保证反序列化后能得到结构完全相同的树。空结点用 `#` 表示，结点之间用逗号分隔。

示例：二叉树 `{1, 2, 3, null, null, 4, 5}`，序列化结果可以是 `"1,2,#,#,3,4,#,#,5,#,#"`，反序列化后结构不变。

![序列化二叉树示例](../images/serializeTree.png)

在线刷题：[牛客网](https://www.nowcoder.com/share/jump/8484115461699856019045)

## 刷题思路

采用前序遍历：遇到空结点输出 `#`，非空结点输出结点值，然后递归序列化左子树和右子树，结果用逗号拼接。

反序列化时按逗号切分，使用一个游标挨个读取：读到 `#` 返回 `null`；否则创建当前结点，再递归构造左子树和右子树。游标需要跨递归共享，可以用闭包变量。

## 代码实现

::: code-tabs#serialize-tree
@tab TS
@[code ts](@algorithm/sword-point/ts/树/SerializeTree.ts)

@tab JS
@[code js](@algorithm/sword-point/js/树/SerializeTree.js)

@tab C
@[code c](@algorithm/sword-point/c/树/SerializeTree.c)

@tab Java
@[code java](@algorithm/sword-point/java/树/SerializeTree.java)
:::

## 一些建议

- 序列化格式没有标准答案，前后一致即可，但空结点必须占位，否则分不清左右子树
- 反序列化不要每次 `shift()` 删数组头部，大数据量下会慢，用下标游标更合适
- 空树序列化成 `"#"` 或空字符串都行，反序列化时两种都要能处理
