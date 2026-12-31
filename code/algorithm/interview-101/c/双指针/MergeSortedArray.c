#include <stdio.h>

/**
 * 合并两个有序的数组
 * 思路：采用双指针分别遍历两个升序数组，每次取较小值追加到结果中，最后拼接剩余元素
 * 时间复杂度 O(m + n)，空间复杂度 O(m + n)
 */

#define MAX_LENGTH 100

/**
 * 合并两个升序数组，返回合并后的长度
 */
static int mergeSortedArray(const int *a, int aLength, const int *b, int bLength, int *result) {
    int i = 0;
    int j = 0;
    int count = 0;
    while (i < aLength && j < bLength) {
        if (a[i] <= b[j])
            result[count++] = a[i++];
        else
            result[count++] = b[j++];
    }
    while (i < aLength)
        result[count++] = a[i++];
    while (j < bLength)
        result[count++] = b[j++];
    return count;
}

int main(void) {
    int a[] = {1, 3, 5};
    int b[] = {2, 4, 6};
    int result[MAX_LENGTH];
    int count = mergeSortedArray(a, 3, b, 3, result);
    printf("合并后的升序数组：[");
    for (int i = 0; i < count; i++)
        printf("%s%d", i == 0 ? "" : ", ", result[i]);
    printf("]\n");
    return 0;
}
