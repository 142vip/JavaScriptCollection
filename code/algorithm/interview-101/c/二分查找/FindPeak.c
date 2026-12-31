#include <stdio.h>

/**
 * 寻找峰值
 * 思路：二分查找，比较中点与中点的下一个元素，如果处于上升趋势则峰值在右半区间，否则在左半区间
 * 时间复杂度 O(log n)，空间复杂度 O(1)
 */

/**
 * 查找数组中的峰值元素下标
 */
static int findPeak(const int *nums, int length) {
    int left = 0;
    int right = length - 1;
    while (left < right) {
        int mid = left + (right - left) / 2;
        // mid 右边在上升，峰值一定在右半区间
        if (nums[mid] < nums[mid + 1])
            left = mid + 1;
        else
            right = mid;
    }
    return left;
}

int main(void) {
    int nums1[] = {1, 2, 3, 1};
    int nums2[] = {1, 2, 1, 3, 5, 6, 4};
    printf("数组 [1, 2, 3, 1] 的峰值下标：%d\n", findPeak(nums1, 4));
    printf("数组 [1, 2, 1, 3, 5, 6, 4] 的峰值下标：%d\n", findPeak(nums2, 7));
    return 0;
}
