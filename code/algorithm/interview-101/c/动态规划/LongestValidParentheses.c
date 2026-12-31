#include <stdio.h>
#include <string.h>

/**
 * 最长的括号子串
 * 思路：栈中存放下标，初始压入 -1 作为哨兵，遇到左括号入栈，遇到右括号出栈，栈空时压入当前位置，否则用当前位置减去栈顶得到有效括号长度
 * 时间复杂度 O(n)，空间复杂度 O(n)
 */

#define MAX_LENGTH 100

/**
 * 最长有效括号子串的长度
 */
static int longestValidParentheses(const char *s) {
    int length = (int)strlen(s);
    int stack[MAX_LENGTH];
    int top = -1;
    stack[++top] = -1;
    int max = 0;
    for (int i = 0; i < length; i++) {
        if (s[i] == '(') {
            stack[++top] = i;
        }
        else {
            top--;
            if (top < 0) {
                stack[++top] = i;
            }
            else {
                int current = i - stack[top];
                if (current > max)
                    max = current;
            }
        }
    }
    return max;
}

int main(void) {
    printf("最长有效括号子串长度：%d\n", longestValidParentheses("(()"));
    return 0;
}
