---
title: SHELL-9 统计每个单词出现的个数
permalink: /solo-algorithm/shell/shell-9.html
---

# SHELL-9 统计每个单词出现的个数

## 题目链接

- [牛客网](https://www.nowcoder.com/share/jump/8484115461699868088684)

## 题目描述

写一个 bash 脚本，统计文本文件 `nowcoder.txt` 中每个单词出现的个数。

为简单起见，可以假设：
- `nowcoder.txt` 只包含小写字母和空格
- 每个单词只由小写字母组成
- 单词之间由一个或多个空格分隔

示例：
假设 `nowcoder.txt` 内容如下：

```text
welcome nowcoder
welcome to nowcoder
nowcoder
```

你的脚本应当输出（按词频升序排列）：

```text
to 1
welcome 2
nowcoder 3
```

说明：不用担心个数相同的单词的排序问题，题目保证每个单词出现的个数都不相同。

## 刷题思路

先用 `awk` 遍历每行的每个字段，把单词放进关联数组计数，最后输出“单词 次数”，再交给 `sort` 按第二列数字排序。

也可以用 `tr -s '[:space:]' '\n'` 把空白统一换成换行，接 `sort | uniq -c` 统计，再调整输出列顺序。`awk` 写法少一次管道，输出格式也更好控制。

## 代码实现

@[code bash](@algorithm/shell/shell-9.sh)

## 一些建议

- `sort -k2,2n` 里的 `n` 是按数值排序，不要漏掉
- 默认的字典序会把 `10` 排在 `2` 前面，词频大了之后就会出错
- 如果输入可能包含大小写，先明确需求是否要合并计数；需要合并时在 `awk` 里用 `tolower($i)`，不要直接用 `sort -f`，那只影响排序，不会合并不同大小写的单词
