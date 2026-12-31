---
title: BM49 表达式求值
permalink: /solo-algorithm/interview-101/evaluateExpression.html
---

# BM49 表达式求值

## 题目描述

请写一个整数计算器，支持加法、减法、乘法以及括号运算，并支持多位数。保证表达式合法，运算结果在整数范围内。

要求：空间复杂度 $O(n)$，时间复杂度 $O(n)$。

示例：

```text
输入："1+2*3"
输出：7

输入："(2*(3-4))*5"
输出：-10

输入："3+2*3*4-1"
输出：26
```

在线刷题：[牛客网](https://www.nowcoder.com/exam/oj/ta?tpId=295)

## 刷题思路

使用递归下降法，把表达式拆成三层：

- `parseExpression` 处理加减：先取一个乘除项，再循环处理 `+`、`-`
- `parseTerm` 处理乘法：先取一个因子，再循环处理 `*`
- `parseFactor` 处理数字、括号和一元负号：
  - 遇到 `(` 递归求括号内的表达式，跳过 `)` 返回
  - 遇到 `-` 递归求后面的因子再取负
  - 否则读取完整的多位数
- 用一个共享下标 `index` 从左到右扫描字符串，处理完一层就消费掉对应的符号

## 代码实现

::: code-tabs#evaluate-expression
@tab TS
@[code ts](@algorithm/interview-101/ts/堆栈队列/EvaluateExpression.ts)

@tab JS
@[code js](@algorithm/interview-101/js/堆栈队列/EvaluateExpression.js)

@tab C
@[code c](@algorithm/interview-101/c/堆栈队列/EvaluateExpression.c)

@tab Java
@[code java](@algorithm/interview-101/java/堆栈队列/EvaluateExpression.java)
:::

## 一些建议

- 优先级靠「先乘除、后加减」的调用层次解决，不需要显式比较运算符优先级
- 读取多位数要用循环累积，不能只取一位
- 牛客示例未必带空格，这里先去掉空白字符，两种输入都能处理
