---
title: SHELL-6 去掉空行
permalink: /solo-algorithm/shell/shell-6.html
---

# SHELL-6 去掉空行

## 题目链接

- [牛客网](https://www.nowcoder.com/share/jump/8484115461699868025437)

## 题目描述

写一个 bash 脚本，去掉文本文件 `nowcoder.txt` 中的空行。

示例：
假设 `nowcoder.txt` 内容如下：

```text
abc

567

aaa
bbb

ccc
```

你的脚本应当输出：

```text
abc
567
aaa
bbb
ccc
```

## 刷题思路

`awk 'NF' nowcoder.txt` 会打印 `NF` 非 0 的行，等价于 `awk 'NF > 0'`。这是最短的写法。

同样可以用 `grep -v '^$' nowcoder.txt` 或 `sed '/^$/d' nowcoder.txt`。这三条命令都只去掉完全为空的行；如果文件里有只含空格的行，需要改成 `awk 'NF'`。

## 代码实现

@[code bash](@algorithm/shell/shell-6.sh)

## 一些建议

- `grep -v '^$'` 和 `sed '/^$/d'` 只认空字符行，和 `awk 'NF'` 在处理仅含空格的行时结果不同
- 处理用户输入、配置文件时建议用 `awk 'NF'`，更符合“去掉空白行”的直觉
- 文件很大时不要用 `while read` 逐行判断再 `echo`，每条记录都启动一次命令会慢很多，交给 `awk`、`sed`、`grep` 批量处理更合适
