#include <stdio.h>
#include <stdlib.h>

/**
 * 最小的 k 个数
 * 思路：复制一份数组升序排序后取前 k 个，不修改原数组
 * 时间复杂度 O(n log n)，空间复杂度 O(n)
 */

/**
 * 升序比较函数
 */
static int compareInt(const void *a, const void *b) {
    int x = *(const int *)a;
    int y = *(const int *)b;
    return (x > y) - (x < y);
}

/**
 * 找出数组中最小的 k 个数并写入 result，返回实际写入的个数
 */
static int getLeastNumbers(const int input[], int n, int k, int result[]) {
    if (n <= 0 || k <= 0) {
        return 0;
    }
    if (k > n) {
        k = n;
    }
    int *copy = malloc((size_t)n * sizeof(int));
    for (int i = 0; i < n; i++) {
        copy[i] = input[i];
    }
    qsort(copy, (size_t)n, sizeof(int), compareInt);
    for (int i = 0; i < k; i++) {
        result[i] = copy[i];
    }
    free(copy);
    return k;
}

int main(void) {
    const int input[] = {4, 5, 1, 6, 2, 7, 3, 8};
    int result[4] = {0};
    int count = getLeastNumbers(input, 8, 4, result);
    printf("最小的 4 个数：[");
    for (int i = 0; i < count; i++) {
        if (i > 0) {
            printf(", ");
        }
        printf("%d", result[i]);
    }
    printf("]\n");
    return 0;
}
