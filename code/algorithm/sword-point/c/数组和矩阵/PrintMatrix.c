#include <stdio.h>

/**
 * 顺时针打印矩阵
 * 思路：用上下左右四个边界向中心收缩，依次遍历上边、右边、下边、左边，注意只剩一行或一列时避免重复
 * 时间复杂度 O(m×n)，空间复杂度 O(1)（不含结果）
 */

/**
 * 顺时针打印矩阵，结果写入 result，返回打印的元素个数
 */
static int printMatrix(int rows, int cols, const int matrix[rows][cols], int result[]) {
    if (rows <= 0 || cols <= 0) {
        return 0;
    }
    int count = 0;
    int top = 0;
    int bottom = rows - 1;
    int left = 0;
    int right = cols - 1;

    while (top <= bottom && left <= right) {
        // 上边：从左到右
        for (int j = left; j <= right; j++) {
            result[count++] = matrix[top][j];
        }
        top++;

        // 右边：从上到下
        for (int i = top; i <= bottom; i++) {
            result[count++] = matrix[i][right];
        }
        right--;

        // 下边：从右到左，只剩一行时跳过
        if (top <= bottom) {
            for (int j = right; j >= left; j--) {
                result[count++] = matrix[bottom][j];
            }
            bottom--;
        }

        // 左边：从下到上，只剩一列时跳过
        if (left <= right) {
            for (int i = bottom; i >= top; i--) {
                result[count++] = matrix[i][left];
            }
            left++;
        }
    }
    return count;
}

int main(void) {
    const int matrix[4][4] = {
        {1, 2, 3, 4},
        {5, 6, 7, 8},
        {9, 10, 11, 12},
        {13, 14, 15, 16},
    };
    int result[16] = {0};
    int count = printMatrix(4, 4, matrix, result);
    printf("顺时针打印结果：[");
    for (int i = 0; i < count; i++) {
        if (i > 0) {
            printf(", ");
        }
        printf("%d", result[i]);
    }
    printf("]\n");
    return 0;
}
