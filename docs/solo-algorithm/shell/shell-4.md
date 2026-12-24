---
title: SHELL-4 输出第5行的内容
permalink: /solo-algorithm/shell/shell-4.html
---

# SHELL-4 输出第5行的内容

## 题目链接

- [牛客网](https://www.nowcoder.com/share/jump/8484115461699866812329)

## 题目描述

编写一个 bash 脚本，输出文本文件 `nowcoder.txt` 中第 5 行的内容。

示例：
假设 `nowcoder.txt` 内容如下：

```text
welcome
to
nowcoder
this
is
shell
code
```

你的脚本应当输出：

```text
is
```

## 刷题思路

按行号取内容，`sed -n '5p' nowcoder.txt` 最直接。`-n` 关闭默认输出，`5p` 只打印第 5 行。

其他做法：`awk 'NR == 5 { print }' nowcoder.txt`，或者 `head -n 5 nowcoder.txt | tail -n 1`。三种写法结果一样，按行号定位优先考虑 `sed` 或 `awk`。

## 代码实现

@[code bash](@algorithm/shell/shell-4.sh)

## 一些建议

- 文件不足 5 行时，`sed` 和 `awk` 都不会输出内容，也不会报错
- 脚本里如果没有额外判空，调用方看到的可能是空字符串，需要的话可以自己判断文件行数
- 不要用 `head -5 | tail -1` 这种组合去取固定行，每多一层管道就多一次进程开销，行号一变还要改两个数字
