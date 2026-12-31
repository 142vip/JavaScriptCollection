#include <stdio.h>

/**
 * 二维数组中的查找
 * 思路：从右上角开始，当前值大于 target 时左移一列，小于 target 时下移一行
 * 时间复杂度 O(m + n)，空间复杂度 O(1)
 */

/**
 * 在行列都有序的二维数组中查找 target，存在返回 1，否则返回 0
 */
static int find(int target, int rows, int cols, const int matrix[rows][cols]) {
    // 从右上角开始，向左变小，向下变大
    int row = 0;
    int col = cols - 1;
    while (row < rows && col >= 0) {
        int current = matrix[row][col];
        if (current == target) {
            return 1;
        }
        if (current > target) {
            col--;
        } else {
            row++;
        }
    }
    return 0;
}

int main(void) {
    const int matrix[4][4] = {
        {1, 2, 8, 9},
        {2, 4, 9, 12},
        {4, 7, 10, 13},
        {6, 8, 11, 15},
    };
    printf("查找 7 的结果：%s\n", find(7, 4, 4, matrix) ? "true" : "false");
    printf("查找 3 的结果：%s\n", find(3, 4, 4, matrix) ? "true" : "false");
    return 0;
}
