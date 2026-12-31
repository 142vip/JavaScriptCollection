#include <stdio.h>

/**
 * 岛屿数量
 * 思路：遍历网格，每遇到一个 '1' 就计数加一，并用 DFS 把与它相连的所有 '1' 改成 '0' 避免重复计数
 * 时间复杂度 O(mn)，空间复杂度 O(mn)
 */

/**
 * 从 (row, col) 出发淹没当前岛屿
 */
static void dfs(int rows, int cols, int row, int col, char grid[rows][cols]) {
    if (row < 0 || row >= rows || col < 0 || col >= cols || grid[row][col] != '1')
        return;
    grid[row][col] = '0';
    int dr[4] = {1, -1, 0, 0};
    int dc[4] = {0, 0, 1, -1};
    for (int d = 0; d < 4; d++)
        dfs(rows, cols, row + dr[d], col + dc[d], grid);
}

/**
 * 求网格中岛屿的数量
 */
static int numIslands(int rows, int cols, char grid[rows][cols]) {
    if (rows == 0 || cols == 0)
        return 0;
    int count = 0;
    for (int row = 0; row < rows; row++) {
        for (int col = 0; col < cols; col++) {
            if (grid[row][col] == '1') {
                count++;
                dfs(rows, cols, row, col, grid);
            }
        }
    }
    return count;
}

int main(void) {
    char grid1[4][5] = {
        {'1', '1', '0', '0', '0'},
        {'1', '1', '0', '0', '0'},
        {'0', '0', '1', '0', '0'},
        {'0', '0', '0', '1', '1'},
    };
    printf("网格 1 中岛屿的数量：%d\n", numIslands(4, 5, grid1));
    char grid2[2][5] = {
        {'1', '0', '1', '0', '1'},
        {'1', '0', '0', '0', '1'},
    };
    printf("网格 2 中岛屿的数量：%d\n", numIslands(2, 5, grid2));
    return 0;
}
