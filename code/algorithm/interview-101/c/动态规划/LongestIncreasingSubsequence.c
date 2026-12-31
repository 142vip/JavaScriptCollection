#include <stdio.h>

/**
 * 最长上升子序列(一)
 * 思路：维护 tails 数组，tails[k] 表示长度为 k + 1 的递增子序列末尾最小值，遍历时二分查找替换位置
 * 时间复杂度 O(n log n)，空间复杂度 O(n)
 */

#define MAX_LENGTH 100

/**
 * 最长严格递增子序列的长度
 */
static int longestIncreasingSubsequence(const int *arr, int length) {
    if (length == 0)
        return 0;
    int tails[MAX_LENGTH];
    int size = 0;
    for (int i = 0; i < length; i++) {
        int left = 0;
        int right = size;
        while (left < right) {
            int middle = (left + right) / 2;
            if (tails[middle] < arr[i])
                left = middle + 1;
            else
                right = middle;
        }
        tails[left] = arr[i];
        if (left == size)
            size++;
    }
    return size;
}

int main(void) {
    int data[] = {6, 3, 1, 5, 2, 3, 7};
    int length = (int)(sizeof(data) / sizeof(data[0]));
    printf("数组 [");
    for (int i = 0; i < length; i++)
        printf("%s%d", i == 0 ? "" : ", ", data[i]);
    printf("] 的最长严格递增子序列长度：%d\n", longestIncreasingSubsequence(data, length));
    return 0;
}
