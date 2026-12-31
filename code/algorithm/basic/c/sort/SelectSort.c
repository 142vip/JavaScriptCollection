#include <stdio.h>

/**
 * 简单选择排序
 * 思路：每趟从未排序区间中找出最小元素，与区间首元素交换
 * 时间复杂度 O(n^2)，空间复杂度 O(1)，不稳定排序
 */

/**
 * 对数组做简单选择排序
 */
static void selectSort(int *a, int n) {
    for (int i = 0; i < n - 1; i++) {
        int minIndex = i; // 记录本轮最小元素的下标
        for (int j = i + 1; j < n; j++) {
            if (a[j] < a[minIndex])
                minIndex = j;
        }
        if (minIndex != i) {
            int temp = a[i];
            a[i] = a[minIndex];
            a[minIndex] = temp;
        }
    }
}

/**
 * 打印数组
 */
static void printArray(const int *a, int n) {
    printf("[");
    for (int i = 0; i < n; i++)
        printf("%s%d", i == 0 ? "" : ", ", a[i]);
    printf("]\n");
}

int main(void) {
    int a[] = {49, 38, 65, 97, 76, 13, 27, 49};
    int n = (int)(sizeof(a) / sizeof(a[0]));
    printf("数组 [49, 38, 65, 97, 76, 13, 27, 49] 排序后的结果：");
    selectSort(a, n);
    printArray(a, n);
    return 0;
}
