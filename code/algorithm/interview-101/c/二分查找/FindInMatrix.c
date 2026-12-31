#include <stdio.h>
#include <stdbool.h>

/**
 * 二维数组中的查找
 * 思路：从右上角出发，当前值大于目标值就左移一列，小于目标值就下移一行
 * 时间复杂度 O(m + n)，空间复杂度 O(1)
 */

/**
 * 在行列均递增的二维数组中查找目标值
 */
static bool findInMatrix(int rows, int cols, int matrix[rows][cols], int target) {
    // 从右上角出发：往下走变大，往左走变小
    int row = 0;
    int col = cols - 1;
    while (row < rows && col >= 0) {
        int current = matrix[row][col];
        if (current == target)
            return true;
        if (current > target)
            col--;
        else
            row++;
    }
    return false;
}

/**
 * 输出查找结果
 */
static void printResult(const char *label, bool result) {
    printf("%s：%s\n", label, result ? "true" : "false");
}

int main(void) {
    // 行列均递增的二维数组
    int matrix[4][4] = {
        {1, 2, 8, 9},
        {2, 4, 9, 12},
        {4, 7, 10, 13},
        {6, 8, 11, 15}
    };
    printResult("目标值 7 是否存在", findInMatrix(4, 4, matrix, 7));
    printResult("目标值 16 是否存在", findInMatrix(4, 4, matrix, 16));
    return 0;
}
