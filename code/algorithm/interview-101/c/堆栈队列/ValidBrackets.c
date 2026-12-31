#include <stdio.h>
#include <stdbool.h>
#include <string.h>

/**
 * 有效括号序列
 * 思路：遇到左括号就入栈，遇到右括号时与栈顶配对，不匹配或栈为空则返回 false，遍历结束后栈必须为空
 * 时间复杂度 O(n)，空间复杂度 O(n)
 */

#define MAX_LENGTH 100

/**
 * 判断括号序列是否合法
 */
static bool validBrackets(const char *s) {
    int length = (int)strlen(s);
    char stack[MAX_LENGTH];
    int top = -1;
    for (int i = 0; i < length; i++) {
        char current = s[i];
        if (current == '(' || current == '[' || current == '{') {
            stack[++top] = current;
        }
        else {
            char expected = ' ';
            if (current == ')')
                expected = '(';
            else if (current == ']')
                expected = '[';
            else if (current == '}')
                expected = '{';
            if (top < 0 || stack[top--] != expected)
                return false;
        }
    }
    return top == -1;
}

int main(void) {
    printf("字符串 [] 是否是合法的括号序列：%s\n", validBrackets("[]") ? "true" : "false");
    printf("字符串 ([)] 是否是合法的括号序列：%s\n", validBrackets("([)]") ? "true" : "false");
    return 0;
}
