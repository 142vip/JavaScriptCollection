#include <stdio.h>
#include <string.h>

/**
 * 括号生成
 * 思路：回溯构造括号字符串，左括号数量小于 n 时可以加左括号，右括号数量小于左括号数量时可以加右括号
 * 时间复杂度 O(2^n)，空间复杂度 O(n)
 */

#define MAX_RESULTS 100
#define MAX_LENGTH 20

/**
 * 回溯构造括号字符串
 */
static void backtrack(int n, int open, int close, char *current, int length, char results[MAX_RESULTS][MAX_LENGTH], int *count) {
    if (length == n * 2) {
        current[length] = '\0';
        strcpy(results[*count], current);
        (*count)++;
        return;
    }
    if (open < n) {
        current[length] = '(';
        backtrack(n, open + 1, close, current, length + 1, results, count);
    }
    if (close < open) {
        current[length] = ')';
        backtrack(n, open, close + 1, current, length + 1, results, count);
    }
}

/**
 * 生成所有由 n 对括号组成的合法组合，结果写入 results 并返回数量
 */
static int generateParenthesis(int n, char results[MAX_RESULTS][MAX_LENGTH]) {
    char current[MAX_LENGTH];
    int count = 0;
    backtrack(n, 0, 0, current, 0, results, &count);
    return count;
}

int main(void) {
    char results[MAX_RESULTS][MAX_LENGTH];
    int count = generateParenthesis(3, results);
    printf("n = 3 时生成的所有合法括号组合：[");
    for (int i = 0; i < count; i++)
        printf("%s\"%s\"", i == 0 ? "" : ", ", results[i]);
    printf("]\n");
    return 0;
}
