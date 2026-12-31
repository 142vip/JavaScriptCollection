#include <stdio.h>
#include <string.h>

/**
 * 最长公共子序列
 * 思路：dp[i][j] 表示 s1 前 i 个字符与 s2 前 j 个字符的最长公共子序列长度，填表后从右下角回溯出具体子序列
 * 时间复杂度 O(m * n)，空间复杂度 O(m * n)
 */

#define MAX_LENGTH 100

/**
 * 最长公共子序列，结果写入 result
 */
static void longestCommonSubsequence(const char *s1, const char *s2, char *result) {
    int m = (int)strlen(s1);
    int n = (int)strlen(s2);
    int dp[MAX_LENGTH + 1][MAX_LENGTH + 1] = {0};
    for (int i = 1; i <= m; i++) {
        for (int j = 1; j <= n; j++) {
            if (s1[i - 1] == s2[j - 1]) {
                dp[i][j] = dp[i - 1][j - 1] + 1;
            }
            else {
                dp[i][j] = dp[i - 1][j] > dp[i][j - 1] ? dp[i - 1][j] : dp[i][j - 1];
            }
        }
    }
    if (dp[m][n] == 0) {
        strcpy(result, "-1");
        return;
    }
    char chars[MAX_LENGTH];
    int count = 0;
    int i = m;
    int j = n;
    while (i > 0 && j > 0) {
        if (s1[i - 1] == s2[j - 1]) {
            chars[count++] = s1[i - 1];
            i--;
            j--;
        }
        else if (dp[i - 1][j] >= dp[i][j - 1]) {
            i--;
        }
        else {
            j--;
        }
    }
    // 回溯得到的是逆序字符，反转后写入结果
    for (int k = 0; k < count; k++)
        result[k] = chars[count - 1 - k];
    result[count] = '\0';
}

int main(void) {
    char result[MAX_LENGTH];
    longestCommonSubsequence("abcde", "ace", result);
    printf("最长公共子序列：%s\n", result);
    longestCommonSubsequence("abc", "def", result);
    printf("最长公共子序列（无公共部分）：%s\n", result);
    return 0;
}
