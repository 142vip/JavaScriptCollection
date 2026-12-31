#include <stdio.h>
#include <stdbool.h>
#include <string.h>

/**
 * 正则表达式匹配
 * 思路：dp[i][j] 表示 str 前 i 个字符与 pattern 前 j 个字符是否匹配，遇到 '*' 时按前一个字符匹配或跳过两种方式转移
 * 时间复杂度 O(m * n)，空间复杂度 O(m * n)
 */

#define MAX_LENGTH 100

/**
 * 判断字符串是否匹配正则表达式
 */
static bool regexMatch(const char *str, const char *pattern) {
    int m = (int)strlen(str);
    int n = (int)strlen(pattern);
    bool dp[MAX_LENGTH + 1][MAX_LENGTH + 1];
    memset(dp, 0, sizeof(dp));
    dp[0][0] = true;
    for (int j = 1; j <= n; j++) {
        if (pattern[j - 1] == '*' && j >= 2)
            dp[0][j] = dp[0][j - 2];
    }
    for (int i = 1; i <= m; i++) {
        for (int j = 1; j <= n; j++) {
            if (pattern[j - 1] == '*') {
                if (str[i - 1] == pattern[j - 2] || pattern[j - 2] == '.')
                    dp[i][j] = dp[i - 1][j] || dp[i][j - 2];
                else
                    dp[i][j] = dp[i][j - 2];
            }
            else if (pattern[j - 1] == '.' || pattern[j - 1] == str[i - 1]) {
                dp[i][j] = dp[i - 1][j - 1];
            }
        }
    }
    return dp[m][n];
}

int main(void) {
    printf("字符串 aaa 是否匹配 a*a：%s\n", regexMatch("aaa", "a*a") ? "true" : "false");
    printf("字符串 ab 是否匹配 a*c：%s\n", regexMatch("ab", "a*c") ? "true" : "false");
    return 0;
}
