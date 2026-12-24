---
title: SHELL-1 统计文件的行数
permalink: /solo-algorithm/shell/shell-1.html
---

# SHELL-1 统计文件的行数

## 题目链接

- [牛客网](https://www.nowcoder.com/practice/205ccba30b264ae697a78f425f276779)

## 题目描述

编写一个 bash 脚本，输出文本文件 `nowcoder.txt` 中的行数。

示例：
假设 `nowcoder.txt` 内容如下：

```text
#include <iostream>
using namespace std;
int main()
{
    int a = 10;
    int b = 100;
    cout << "a + b:" << a + b << endl;
    return 0;
}
```

你的脚本应当输出：

```text
9
```

## 刷题思路

统计行数最直接的是 `wc -l`。写成 `wc -l < nowcoder.txt` 只输出数字，不带文件名，方便直接比对结果；如果写成 `wc -l nowcoder.txt`，输出里会多一个文件名。

也可以用 `awk 'END { print NR }' nowcoder.txt`。两种写法在正常文本上结果一致，区别在文件最后一行没有换行符时：`wc -l` 统计的是换行符个数，会少算一行，而 `awk` 的 `NR` 是按记录计数，仍会算上最后一行。

## 代码实现

@[code bash](@algorithm/shell/shell-1.sh)

## 一些建议

- 平时查日志行数，`wc -l` 足够快，文件很大时也比 `awk` 省资源
- 需要精确到“最后一行有没有换行符”这种边界，或者后面还要按列处理时，再用 `awk`
- `grep -c '' nowcoder.txt` 也能数行数，但它把每行当匹配结果处理，遇到空文件、二进制文件时行为和直觉不完全一样，考试里可以用，实际脚本里不必绕这一圈
