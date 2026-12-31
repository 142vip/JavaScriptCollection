#include <stdio.h>

/**
 * 矩阵最长递增路径
 * 思路：DFS + 记忆化搜索，memo 缓存从每个格子出发的最长递增路径长度，只向值更大的相邻格子扩展
 * 时间复杂度 O(nm)，空间复杂度 O(nm)
 */

#define MAX_SIZE 100

/**
 * 计算从 (row, col) 出发的最长递增路径长度
 */
static int dfs(int rows, int cols, int row, int col, const int matrix[rows][cols], int memo[rows][cols]) {
    if (memo[row][col] != 0)
        return memo[row][col];
    int dr[4] = {1, -1, 0, 0};
    int dc[4] = {0, 0, 1, -1};
    int max = 1;
    for (int d = 0; d < 4; d++) {
        int nextRow = row + dr[d];
        int nextCol = col + dc[d];
        if (nextRow >= 0 && nextRow < rows && nextCol >= 0 && nextCol < cols
            && matrix[nextRow][nextCol] > matrix[row][col]) {
            int value = dfs(rows, cols, nextRow, nextCol, matrix, memo) + 1;
            if (value > max)
                max = value;
        }
    }
    memo[row][col] = max;
    return max;
}

/**
 * 求矩阵中最长递增路径的长度
 */
static int longestIncreasingPath(int rows, int cols, const int matrix[rows][cols]) {
    if (rows == 0 || cols == 0)
        return 0;
    int memo[MAX_SIZE][MAX_SIZE];
    for (int i = 0; i < rows; i++) {
        for (int j = 0; j < cols; j++)
            memo[i][j] = 0;
    }
    int result = 0;
    for (int i = 0; i < rows; i++) {
        for (int j = 0; j < cols; j++) {
            int value = dfs(rows, cols, i, j, matrix, memo);
            if (value > result)
                result = value;
        }
    }
    return result;
}

int main(void) {
    int matrix1[2][2] = {{1, 2}, {4, 3}};
    printf("矩阵 [[1, 2], [4, 3]] 的最长递增路径长度：%d\n", longestIncreasingPath(2, 2, matrix1));
    int matrix2[3][3] = {{1, 2, 3}, {4, 5, 6}, {7, 8, 9}};
    printf("矩阵 [[1, 2, 3], [4, 5, 6], [7, 8, 9]] 的最长递增路径长度：%d\n", longestIncreasingPath(3, 3, matrix2));
    return 0;
}
