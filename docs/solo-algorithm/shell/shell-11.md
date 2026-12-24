---
title: SHELL-11 转置文件的内容
permalink: /solo-algorithm/shell/shell-11.html
---

# SHELL-11 转置文件的内容

## 题目链接

- [牛客网](https://www.nowcoder.com/exam/oj?tab=SHELL%E7%AF%87&topicId=195)

## 题目描述

写一个 bash 脚本，转置文本文件 `nowcoder.txt` 的内容。

可以假设每行列数相同，并且每个字段由空格分隔。

示例：
假设 `nowcoder.txt` 内容如下：

```text
job salary
c++ 13
java 14
php 12
```

你的脚本应当输出：

```text
job c++ java php
salary 13 14 12
```

## 刷题思路

把每一列收集成一个字符串：`awk` 遍历字段，第一行时记录每个字段的初始值，后续行把同一列的字段拼到对应列后面，`END` 时逐列输出。

因为列数由第一行决定，用 `NF` 记住列数，输出时按列号从 1 到 `NF` 打印。

## 代码实现

@[code bash](@algorithm/shell/shell-11.sh)

## 一些建议

- 这类题的前提是每行列数相同，所以没有按不同列数做补齐
- 实际处理 CSV/TSV 时，列数不一致很常见，需要先用 `awk` 或专门的工具检查每行字段数，再决定是否转置
- `awk` 数组下标从 1 开始，和字段编号一致，不要再做减一处理
- 拼接时注意补空格，否则 `c++`、`java` 会粘在一起
