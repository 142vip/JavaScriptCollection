#include <stdio.h>
#include <stdlib.h>

/**
 * 二路归并排序
 * 思路：分治，先递归排好左右两个子区间，再把两个有序区间合并成一个有序区间
 * 时间复杂度 O(n log n)，空间复杂度 O(n)，稳定排序
 */

/**
 * 合并 a[low..mid] 与 a[mid + 1..high]，结果写回 a
 */
static void merge(int *a, int *tmp, int low, int mid, int high) {
    int i = low;
    int j = mid + 1;
    int k = low;
    while (i <= mid && j <= high) {
        if (a[i] <= a[j])
            tmp[k++] = a[i++]; // 相等时先取左边，保证稳定
        else
            tmp[k++] = a[j++];
    }
    while (i <= mid)
        tmp[k++] = a[i++];
    while (j <= high)
        tmp[k++] = a[j++];
    for (int t = low; t <= high; t++)
        a[t] = tmp[t];
}

/**
 * 对区间 a[low..high] 做归并排序
 */
static void mergeSortRange(int *a, int *tmp, int low, int high) {
    if (low >= high)
        return;
    int mid = low + (high - low) / 2;
    mergeSortRange(a, tmp, low, mid);
    mergeSortRange(a, tmp, mid + 1, high);
    merge(a, tmp, low, mid, high);
}

/**
 * 对数组做归并排序
 */
static void mergeSort(int *a, int n) {
    int *tmp = (int *)malloc(sizeof(int) * n);
    if (tmp == NULL)
        return;
    mergeSortRange(a, tmp, 0, n - 1);
    free(tmp);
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
    mergeSort(a, n);
    printArray(a, n);
    return 0;
}
