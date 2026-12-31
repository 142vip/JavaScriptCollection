#include <stdio.h>
#include <stdlib.h>

/**
 * 和为 S 的连续正数序列
 * 思路：滑动窗口记录 [left, right] 的和，和偏小右指针右移，和偏大左指针右移，相等时收集序列
 * 时间复杂度 O(n)，空间复杂度 O(n)（存放结果）
 */

/**
 * 找出所有和为 sum 的连续正数序列
 * 返回序列集合，通过 returnSize 输出序列个数，通过 columnSizes 输出每个序列的长度
 */
static int **findContinuousSequence(int sum, int *returnSize, int **columnSizes) {
    int capacity = 8;
    int **result = malloc((size_t)capacity * sizeof(int *));
    int *sizes = malloc((size_t)capacity * sizeof(int));
    int count = 0;
    int limit = (sum + 1) / 2;
    int left = 1;
    int right = 2;
    int current = left + right;

    while (left <= limit) {
        if (current == sum) {
            if (count == capacity) {
                capacity *= 2;
                result = realloc(result, (size_t)capacity * sizeof(int *));
                sizes = realloc(sizes, (size_t)capacity * sizeof(int));
            }
            int length = right - left + 1;
            int *sequence = malloc((size_t)length * sizeof(int));
            for (int i = 0; i < length; i++) {
                sequence[i] = left + i;
            }
            result[count] = sequence;
            sizes[count] = length;
            count++;
            current -= left;
            left++;
        } else if (current < sum) {
            right++;
            current += right;
        } else {
            current -= left;
            left++;
        }
    }
    *returnSize = count;
    *columnSizes = sizes;
    return result;
}

/**
 * 按 [[1, 2], [3]] 的格式打印二维序列
 */
static void printSequences(int **sequences, int count, const int *sizes) {
    printf("[");
    for (int i = 0; i < count; i++) {
        if (i > 0) {
            printf(", ");
        }
        printf("[");
        for (int j = 0; j < sizes[i]; j++) {
            if (j > 0) {
                printf(", ");
            }
            printf("%d", sequences[i][j]);
        }
        printf("]");
    }
    printf("]");
}

int main(void) {
    int count = 0;
    int *sizes = NULL;
    int **sequences = findContinuousSequence(15, &count, &sizes);
    printf("和为 15 的连续序列：");
    printSequences(sequences, count, sizes);
    printf("\n");
    for (int i = 0; i < count; i++) {
        free(sequences[i]);
    }
    free(sequences);
    free(sizes);
    return 0;
}
