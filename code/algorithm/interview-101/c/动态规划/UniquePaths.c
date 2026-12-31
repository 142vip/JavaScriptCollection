#include <stdio.h>

/**
 * 不同路径的数目(一)
 * 思路：dp[j] 表示到达当前行第 j 列的不同路径数，第一行全部为 1，逐行累加左侧与上方的路径数
 * 时间复杂度 O(m * n)，空间复杂度 O(n)
 */

#define MAX_SIZE 100

/**
 * 从左上角到右下角的不同路径数
 */
static int uniquePaths(int m, int n) {
    int dp[MAX_SIZE];
    for (int j = 0; j < n; j++)
        dp[j] = 1;
    for (int i = 1; i < m; i++) {
        for (int j = 1; j < n; j++)
            dp[j] += dp[j - 1];
    }
    return dp[n - 1];
}

int main(void) {
    printf("3 行 7 列网格的不同路径数：%d\n", uniquePaths(3, 7));
    return 0;
}
