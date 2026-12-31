#include <stdio.h>

/**
 * 数字在升序数组中出现的次数
 * 思路：分别二分查找第一个大于等于 k 和第一个大于 k 的位置，两者相减就是出现次数
 * 时间复杂度 O(log n)，空间复杂度 O(1)
 */

/**
 * 查找第一个大于 target 的下标
 */
static int upperBound(const int data[], int n, int target) {
    int left = 0;
    int right = n;
    while (left < right) {
        int mid = left + (right - left) / 2;
        if (data[mid] <= target) {
            left = mid + 1;
        } else {
            right = mid;
        }
    }
    return left;
}

/**
 * 统计数字 k 在升序数组中出现的次数
 */
static int getNumberOfK(const int data[], int n, int k) {
    if (n == 0) {
        return 0;
    }
    // 大于 k 的位置减去大于等于 k 的位置，就是 k 的个数
    return upperBound(data, n, k) - upperBound(data, n, k - 1);
}

int main(void) {
    const int data[] = {1, 2, 3, 3, 3, 3, 4, 5};
    int n = (int)(sizeof(data) / sizeof(data[0]));
    printf("3 出现的次数：%d\n", getNumberOfK(data, n, 3));
    return 0;
}
