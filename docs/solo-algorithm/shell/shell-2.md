---
title: SHELL-2 打印文件的最后5行
permalink: /solo-algorithm/shell/shell-2.html
---

# SHELL-2 打印文件的最后5行

## 题目链接

- [牛客网](https://www.nowcoder.com/exam/oj?tab=SHELL%E7%AF%87&topicId=195)

## 题目描述

查看日志时经常需要从文件末尾往前看。编写一个 bash 脚本，输出文本文件 `nowcoder.txt` 中的最后 5 行。

示例：
假设 `nowcoder.txt` 内容如下：

```text
#include<iostream>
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
int a = 10;
int b = 100;
cout << "a + b:" << a + b << endl;
return 0;
}
```

## 刷题思路

直接使用 `tail -n 5 nowcoder.txt`，`-n` 指定末尾行数。文件不足 5 行时，`tail` 会输出全部内容，不会报错。

如果不想用 `tail`，也可以用 `awk` 把每行存进数组，`END` 阶段从 `NR-4` 输出到 `NR`，但单纯取末尾几行没有必要写得这么绕。

## 代码实现

@[code bash](@algorithm/shell/shell-2.sh)

## 一些建议

- 写脚本时建议固定用 `tail -n 5`，不要用老式的 `tail -5`
- 后者在部分环境里会提示 deprecated，而且参数前面少个 `-n`，可读性也差一些
- 需要持续跟踪日志新增内容时用 `tail -f`，面试时不要把它和 `-n` 混淆：`-f` 会一直阻塞等待新内容，不适合跑完就退出的脚本
