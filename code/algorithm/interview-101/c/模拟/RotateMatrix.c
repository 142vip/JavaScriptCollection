#include <stdio.h>

/**
 * 顺时针旋转矩阵
 * 思路：原矩阵 (i, j) 位置的元素顺时针旋转 90 度后落到新矩阵 (j, n - 1 - i) 位置，按映射直接写入新矩阵
 * 时间复杂度 O(n^2)，空间复杂度 O(n^2)
 */

/**
 * 将 n x n 矩阵顺时针旋转 90 度，结果写入 result
 */
static void rotateMatrix(int n, const int mat[n][n], int result[n][n]) {
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < n; j++)
            result[j][n - 1 - i] = mat[i][j];
    }
}

/**
 * 打印矩阵
 */
static void printMatrix(int n, const int matrix[n][n]) {
    printf("[");
    for (int i = 0; i < n; i++) {
        if (i > 0)
            printf(", ");
        printf("[");
        for (int j = 0; j < n; j++)
            printf("%s%d", j == 0 ? "" : ", ", matrix[i][j]);
        printf("]");
    }
    printf("]\n");
}

int main(void) {
    int mat[3][3] = {{1, 2, 3}, {4, 5, 6}, {7, 8, 9}};
    int result[3][3];
    rotateMatrix(3, mat, result);
    printf("矩阵 [[1, 2, 3], [4, 5, 6], [7, 8, 9]] 顺时针旋转 90 度后的结果：");
    printMatrix(3, result);
    return 0;
}
