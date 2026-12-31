#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/**
 * 把数组排成最小的数
 * 思路：自定义排序规则，若 a+b 的字典序小于 b+a，则 a 排在 b 前面，排序后依次拼接
 * 时间复杂度 O(n log n)，空间复杂度 O(n)
 */

/**
 * 比较两个数字拼接后的字典序
 */
static int compareNumber(const void *a, const void *b) {
    char ab[32];
    char ba[32];
    snprintf(ab, sizeof(ab), "%d%d", *(const int *)a, *(const int *)b);
    snprintf(ba, sizeof(ba), "%d%d", *(const int *)b, *(const int *)a);
    return strcmp(ab, ba);
}

/**
 * 把数组中的数字拼接成最小的数
 * 返回新分配的字符串，调用方负责 free
 */
static char *printMinNumber(const int numbers[], int n) {
    int *sorted = malloc((size_t)(n > 0 ? n : 1) * sizeof(int));
    for (int i = 0; i < n; i++) {
        sorted[i] = numbers[i];
    }
    qsort(sorted, (size_t)n, sizeof(int), compareNumber);

    char *result = malloc((size_t)(n > 0 ? n : 1) * 12 + 1);
    result[0] = '\0';
    for (int i = 0; i < n; i++) {
        char part[16];
        snprintf(part, sizeof(part), "%d", sorted[i]);
        strcat(result, part);
    }
    free(sorted);
    return result;
}

int main(void) {
    const int numbers[] = {3, 32, 321};
    char *minNumber = printMinNumber(numbers, 3);
    printf("最小拼接数字：%s\n", minNumber);
    free(minNumber);
    return 0;
}
