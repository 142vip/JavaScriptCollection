#include <stdio.h>

/**
 * 表达式求值（支持 + - * ( ) 与多位数）
 * 思路：递归下降解析，表达式拆成加减项，项拆成乘法因子，因子支持括号、负数与多位数
 * 时间复杂度 O(n)，空间复杂度 O(n)
 */

#define MAX_LENGTH 100

static int parseExpression(const char *expr, int length, int *index);

/**
 * 解析因子，支持括号、负号与多位数
 */
static int parseFactor(const char *expr, int length, int *index) {
    if (expr[*index] == '(') {
        (*index)++;
        int result = parseExpression(expr, length, index);
        (*index)++;
        return result;
    }
    if (expr[*index] == '-') {
        (*index)++;
        return -parseFactor(expr, length, index);
    }
    int number = 0;
    while (*index < length && expr[*index] >= '0' && expr[*index] <= '9') {
        number = number * 10 + (expr[*index] - '0');
        (*index)++;
    }
    return number;
}

/**
 * 解析乘法项
 */
static int parseTerm(const char *expr, int length, int *index) {
    int result = parseFactor(expr, length, index);
    while (*index < length && expr[*index] == '*') {
        (*index)++;
        result *= parseFactor(expr, length, index);
    }
    return result;
}

/**
 * 解析加减表达式
 */
static int parseExpression(const char *expr, int length, int *index) {
    int result = parseTerm(expr, length, index);
    while (*index < length && (expr[*index] == '+' || expr[*index] == '-')) {
        char operator = expr[*index];
        (*index)++;
        int term = parseTerm(expr, length, index);
        result = operator == '+' ? result + term : result - term;
    }
    return result;
}

/**
 * 计算表达式字符串的值，忽略空白字符
 */
static int evaluateExpression(const char *expression) {
    char expr[MAX_LENGTH];
    int length = 0;
    for (int i = 0; expression[i] != '\0'; i++) {
        if (expression[i] != ' ' && expression[i] != '\t')
            expr[length++] = expression[i];
    }
    int index = 0;
    return parseExpression(expr, length, &index);
}

int main(void) {
    printf("表达式 1+2*3 的计算结果：%d\n", evaluateExpression("1+2*3"));
    printf("表达式 (2*(3-4))*5 的计算结果：%d\n", evaluateExpression("(2*(3-4))*5"));
    printf("表达式 3+2*3*4-1 的计算结果：%d\n", evaluateExpression("3+2*3*4-1"));
    return 0;
}
