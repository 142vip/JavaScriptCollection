#include <stdio.h>
#include <string.h>

/**
 * 编辑距离(一)
 * 思路：dp[i][j] 表示 str1 前 i 个字符变到 str2 前 j 个字符的最少操作数，字符相同时继承左上角，否则取增删改三种操作的最小值加一
 * 时间复杂度 O(m * n)，空间复杂度 O(m * n)
 */

#define MAX_LENGTH 100

/**
 * 求三个数中的最小值
 */
static int min3(int a, int b, int c) {
    int result = a < b ? a : b;
    return result < c ? result : c;
}

/**
 * 编辑距离(一)
 */
static int editDistance(const char *str1, const char *str2) {
    int m = (int)strlen(str1);
    int n = (int)strlen(str2);
    int dp[MAX_LENGTH + 1][MAX_LENGTH + 1];
    for (int i = 0; i <= m; i++)
        dp[i][0] = i;
    for (int j = 0; j <= n; j++)
        dp[0][j] = j;
    for (int i = 1; i <= m; i++) {
        for (int j = 1; j <= n; j++) {
            if (str1[i - 1] == str2[j - 1]) {
                dp[i][j] = dp[i - 1][j - 1];
            }
            else {
                dp[i][j] = min3(dp[i - 1][j - 1], dp[i - 1][j], dp[i][j - 1]) + 1;
            }
        }
    }
    return dp[m][n];
}

int main(void) {
    printf("字符串 abc 与 abd 的编辑距离：%d\n", editDistance("abc", "abd"));
    printf("字符串 horse 与 ros 的编辑距离：%d\n", editDistance("horse", "ros"));
    return 0;
}
