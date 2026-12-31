#include <stdio.h>

/**
 * 快速排序
 * 思路：取区间首元素为基准，右边找小于基准的填到左边空位，左边找大于基准的填到右边空位，
 * 两个指针相遇处就是基准的最终位置，再递归处理左右子区间
 * 时间复杂度 O(n log n)，最坏 O(n^2)，空间复杂度 O(log n)，不稳定排序
 */

/**
 * 一次划分：返回基准元素的最终下标
 */
static int partition(int *a, int low, int high) {
    int pivot = a[low]; // 暂存基准，a[low] 位置空出
    while (low < high) {
        // 从右往左找第一个小于基准的元素
        while (low < high && a[high] >= pivot)
            high--;
        a[low] = a[high];
        // 从左往右找第一个大于基准的元素
        while (low < high && a[low] <= pivot)
            low++;
        a[high] = a[low];
    }
    a[low] = pivot; // 基准归位
    return low;
}

/**
 * 对区间 a[low..high] 做快速排序
 */
static void quickSortRange(int *a, int low, int high) {
    if (low < high) {
        int pos = partition(a, low, high);
        quickSortRange(a, low, pos - 1);
        quickSortRange(a, pos + 1, high);
    }
}

/**
 * 对数组做快速排序
 */
static void quickSort(int *a, int n) {
    quickSortRange(a, 0, n - 1);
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
    quickSort(a, n);
    printArray(a, n);
    return 0;
}
