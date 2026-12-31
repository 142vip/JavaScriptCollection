#include <stdio.h>
#include <string.h>

/**
 * 最长公共子串
 * 思路：dp[i][j] 表示以 str1 第 i 个字符和 str2 第 j 个字符结尾的最长公共子串长度，字符相同时由左上方加一得到并记录最大值与结束位置
 * 时间复杂度 O(m * n)，空间复杂度 O(m * n)
 */

#define MAX_LENGTH 100

/**
 * 最长公共子串，结果写入 result
 */
static void longestCommonSubstring(const char *str1, const char *str2, char *result) {
    int m = (int)strlen(str1);
    int n = (int)strlen(str2);
    int dp[MAX_LENGTH + 1][MAX_LENGTH + 1] = {0};
    int maxLength = 0;
    int endIndex = 0;
    for (int i = 1; i <= m; i++) {
        for (int j = 1; j <= n; j++) {
            if (str1[i - 1] == str2[j - 1]) {
                dp[i][j] = dp[i - 1][j - 1] + 1;
                if (dp[i][j] > maxLength) {
                    maxLength = dp[i][j];
                    endIndex = i;
                }
            }
        }
    }
    if (maxLength == 0) {
        strcpy(result, "-1");
        return;
    }
    memcpy(result, str1 + endIndex - maxLength, (size_t)maxLength);
    result[maxLength] = '\0';
}

int main(void) {
    char result[MAX_LENGTH];
    longestCommonSubstring("abcde", "bcd", result);
    printf("最长公共子串：%s\n", result);
    longestCommonSubstring("abc", "xyz", result);
    printf("最长公共子串（无公共部分）：%s\n", result);
    return 0;
}
