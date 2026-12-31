#include <stdio.h>

/**
 * 矩阵的最小路径和
 * 思路：dp[i][j] 表示到达 (i, j) 的最小路径和，由上方和左方较小者加上当前格子的值转移得到
 * 时间复杂度 O(m * n)，空间复杂度 O(m * n)
 */

#define MAX_SIZE 100

/**
 * 从左上角到右下角的最小路径和
 */
static int minPathSum(int rows, int cols, const int matrix[rows][cols]) {
    int dp[MAX_SIZE][MAX_SIZE];
    dp[0][0] = matrix[0][0];
    for (int i = 1; i < rows; i++)
        dp[i][0] = dp[i - 1][0] + matrix[i][0];
    for (int j = 1; j < cols; j++)
        dp[0][j] = dp[0][j - 1] + matrix[0][j];
    for (int i = 1; i < rows; i++) {
        for (int j = 1; j < cols; j++) {
            int top = dp[i - 1][j];
            int left = dp[i][j - 1];
            dp[i][j] = (top < left ? top : left) + matrix[i][j];
        }
    }
    return dp[rows - 1][cols - 1];
}

int main(void) {
    const int matrix[3][3] = {
        {1, 3, 1},
        {1, 5, 1},
        {4, 2, 1},
    };
    printf("矩阵的最小路径和：%d\n", minPathSum(3, 3, matrix));
    return 0;
}
