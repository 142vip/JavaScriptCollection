#include <stdio.h>

/**
 * 寻找第 K 大
 * 思路：快排划分思想做快速选择，把第 K 大转换为第 n - K 小的目标下标，每次划分后只进入目标下标所在的一侧
 * 平均时间复杂度 O(n)，空间复杂度 O(n)
 */

#define MAX_LENGTH 100

/**
 * 快排划分，返回基准元素的最终下标
 */
static int partition(int *nums, int left, int right) {
    int pivot = nums[right];
    int store = left;
    for (int i = left; i < right; i++) {
        if (nums[i] < pivot) {
            int temp = nums[i];
            nums[i] = nums[store];
            nums[store] = temp;
            store++;
        }
    }
    int temp = nums[store];
    nums[store] = nums[right];
    nums[right] = temp;
    return store;
}

/**
 * 寻找数组中前 n 个数中第 k 大的元素
 */
static int findKth(const int *a, int n, int k) {
    int nums[MAX_LENGTH];
    for (int i = 0; i < n; i++)
        nums[i] = a[i];
    int target = n - k;
    int left = 0;
    int right = n - 1;
    while (left <= right) {
        int pivotIndex = partition(nums, left, right);
        if (pivotIndex == target)
            return nums[pivotIndex];
        if (pivotIndex < target)
            left = pivotIndex + 1;
        else
            right = pivotIndex - 1;
    }
    return -1;
}

int main(void) {
    int a[] = {1, 3, 5, 2, 2};
    printf("数组 [1, 3, 5, 2, 2] 中第 3 大的元素：%d\n", findKth(a, 5, 3));
    return 0;
}
