---
title: SHELL-14 求平均值
permalink: /solo-algorithm/shell/shell-14.html
---

# SHELL-14 求平均值

## 题目链接

- [牛客网](https://www.nowcoder.com/exam/oj?tab=SHELL%E7%AF%87&topicId=195)

## 题目描述

写一个 bash 脚本，求输入数组的平均值。

第 1 行为数组长度 N，第 2~N 行为数组元素。例如数组长度为 4，元素为 1、2、9、8：

```text
4
1
2
9
8
```

平均值保留小数点后 3 位，你的脚本应当输出：

```text
5.000
```

## 刷题思路

第一行只用来取数组长度，真正求和的是后面的元素。用 `awk` 处理最方便：`NR == 1` 时记录长度并 `next` 跳过，后续行累加，最后 `printf "%.3f\n", sum / n`。

如果用纯 bash，求和后需要交给 `bc` 或 `awk` 做浮点除法，因为 bash 本身只支持整数运算。

## 代码实现

@[code bash](@algorithm/shell/shell-14.sh)

## 一些建议

- `printf "%.3f"` 会四舍五入并固定 3 位小数，比 `echo "scale=3; ..." | bc` 少一次进程，也不会有 `bc` 输出前导零之类的格式差异
- 如果输入元素可能是小数，`awk` 直接累加同样支持；如果是纯 bash 读入，`sum=$((sum + p))` 会因小数报错，别在这类题里硬用整数运算
