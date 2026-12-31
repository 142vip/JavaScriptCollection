#include <stdio.h>

/**
 * 直接插入排序
 * 思路：把待排序元素插入到前面已经排好序的区间中，比它大的元素依次后移
 * 时间复杂度 O(n^2)，最好 O(n)，空间复杂度 O(1)，稳定排序
 */

/**
 * 对数组做直接插入排序
 */
static void insertSort(int *a, int n) {
    for (int i = 1; i < n; i++) {
        if (a[i] < a[i - 1]) {
            int temp = a[i]; // 暂存待插入元素，空出 a[i] 位置
            int j = i - 1;
            while (j >= 0 && a[j] > temp) {
                a[j + 1] = a[j]; // 比 temp 大的元素统一后移一位
                j--;
            }
            a[j + 1] = temp; // 找到插入点，放回 temp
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
    insertSort(a, n);
    printArray(a, n);
    return 0;
}
