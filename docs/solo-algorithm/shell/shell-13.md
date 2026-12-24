---
title: SHELL-13 去掉所有包含this的句子
permalink: /solo-algorithm/shell/shell-13.html
---

# SHELL-13 去掉所有包含this的句子

## 题目链接

- [牛客网](https://www.nowcoder.com/exam/oj?tab=SHELL%E7%AF%87&topicId=195)

## 题目描述

写一个 bash 脚本，去掉输入中含有 `this` 的语句，把不含 `this` 的语句输出。

示例：
假设输入如下：

```text
that is your bag
is this your bag?
to the degree or extent indicated.
there was a court case resulting from this incident
welcome to nowcoder
```

你的脚本应当输出：

```text
that is your bag
to the degree or extent indicated.
welcome to nowcoder
```

说明：不用太在意输出中的空格和换行。

## 刷题思路

按行过滤即可，`grep -v 'this' nowcoder.txt`，`-v` 表示反向匹配，输出不含 `this` 的行。

也可以用 `sed '/this/d' nowcoder.txt` 或 `awk '!/this/' nowcoder.txt`。三条命令都是子串匹配，只要一行里出现 `this` 就会被过滤掉。

## 代码实现

@[code bash](@algorithm/shell/shell-13.sh)

## 一些建议

- 题目里的 `this` 是子串匹配还是整词匹配，需要看测试数据
- 如果要求整词匹配，`grep -vw 'this'` 或 `awk` 按字段比较更合适，否则 `thistle` 这种包含 `this` 的词也会被误删
- 过滤英文文本时注意大小写
- 样例里都是小写 `this`，如果输入有 `This`，需要加 `-i` 或在 awk 里做大小写处理
