#include <stdio.h>
#include <stdbool.h>

/**
 * N 皇后问题
 * 思路：按行放置皇后，用三个布尔数组记录已占用的列和两条对角线，逐行回溯枚举每一列
 * 时间复杂度 O(n!)，空间复杂度 O(n)
 */

#define MAX_SIZE 20

/**
 * 在第 row 行尝试放置皇后
 */
static void backtrack(int n, int row, bool *cols, bool *diagonals, bool *antiDiagonals, int *count) {
    if (row == n) {
        (*count)++;
        return;
    }
    for (int col = 0; col < n; col++) {
        int diagonal = row - col + n - 1;
        int antiDiagonal = row + col;
        if (cols[col] || diagonals[diagonal] || antiDiagonals[antiDiagonal])
            continue;
        cols[col] = true;
        diagonals[diagonal] = true;
        antiDiagonals[antiDiagonal] = true;
        backtrack(n, row + 1, cols, diagonals, antiDiagonals, count);
        cols[col] = false;
        diagonals[diagonal] = false;
        antiDiagonals[antiDiagonal] = false;
    }
}

/**
 * 求 n 皇后问题的方案数
 */
static int solveNQueens(int n) {
    bool cols[MAX_SIZE];
    bool diagonals[MAX_SIZE * 2];
    bool antiDiagonals[MAX_SIZE * 2];
    for (int i = 0; i < MAX_SIZE; i++)
        cols[i] = false;
    for (int i = 0; i < MAX_SIZE * 2; i++) {
        diagonals[i] = false;
        antiDiagonals[i] = false;
    }
    int count = 0;
    backtrack(n, 0, cols, diagonals, antiDiagonals, &count);
    return count;
}

int main(void) {
    printf("4 皇后问题的方案数：%d\n", solveNQueens(4));
    printf("1 皇后问题的方案数：%d\n", solveNQueens(1));
    return 0;
}
