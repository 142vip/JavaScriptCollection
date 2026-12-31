#include <stdio.h>

/**
 * 螺旋矩阵
 * 思路：按层模拟，用上下左右四个边界控制遍历方向，每遍历完一条边就收缩对应边界
 * 时间复杂度 O(mn)，空间复杂度 O(mn)
 */

#define MAX_LENGTH 100

/**
 * 按螺旋顺序遍历矩阵，结果写入 result 并返回元素个数
 */
static int spiralMatrix(int rows, int cols, const int matrix[rows][cols], int *result) {
    if (rows == 0 || cols == 0)
        return 0;
    int top = 0;
    int bottom = rows - 1;
    int left = 0;
    int right = cols - 1;
    int count = 0;
    while (top <= bottom && left <= right) {
        for (int i = left; i <= right; i++)
            result[count++] = matrix[top][i];
        top++;
        for (int i = top; i <= bottom; i++)
            result[count++] = matrix[i][right];
        right--;
        if (top <= bottom) {
            for (int i = right; i >= left; i--)
                result[count++] = matrix[bottom][i];
            bottom--;
        }
        if (left <= right) {
            for (int i = bottom; i >= top; i--)
                result[count++] = matrix[i][left];
            left++;
        }
    }
    return count;
}

/**
 * 打印数组
 */
static void printArray(const int *arr, int length) {
    printf("[");
    for (int i = 0; i < length; i++)
        printf("%s%d", i == 0 ? "" : ", ", arr[i]);
    printf("]\n");
}

int main(void) {
    int result[MAX_LENGTH];
    int matrix1[3][3] = {{1, 2, 3}, {4, 5, 6}, {7, 8, 9}};
    int count1 = spiralMatrix(3, 3, matrix1, result);
    printf("矩阵 [[1, 2, 3], [4, 5, 6], [7, 8, 9]] 的螺旋遍历结果：");
    printArray(result, count1);
    int matrix2[3][4] = {{1, 2, 3, 4}, {5, 6, 7, 8}, {9, 10, 11, 12}};
    int count2 = spiralMatrix(3, 4, matrix2, result);
    printf("矩阵 [[1, 2, 3, 4], [5, 6, 7, 8], [9, 10, 11, 12]] 的螺旋遍历结果：");
    printArray(result, count2);
    return 0;
}
