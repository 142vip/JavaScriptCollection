#include <stdio.h>

/**
 * 打家劫舍(二)
 * 思路：首尾相连成环，分别计算不偷第一个房间和不偷最后一个房间两种情况的最大金额，取较大者
 * 时间复杂度 O(n)，空间复杂度 O(1)
 */

/**
 * 线性排列房间能偷到的最大金额
 */
static int robLinear(const int *nums, int length) {
    int previous = 0;
    int current = 0;
    for (int i = 0; i < length; i++) {
        int next = current > previous + nums[i] ? current : previous + nums[i];
        previous = current;
        current = next;
    }
    return current;
}

/**
 * 环形排列房间能偷到的最大金额
 */
static int robII(const int *nums, int length) {
    if (length == 0)
        return 0;
    if (length == 1)
        return nums[0];
    int withoutFirst = robLinear(nums + 1, length - 1);
    int withoutLast = robLinear(nums, length - 1);
    return withoutFirst > withoutLast ? withoutFirst : withoutLast;
}

int main(void) {
    int nums1[] = {2, 3, 2};
    int nums2[] = {1, 2, 3, 1};
    printf("环形打家劫舍的最大金额（[2, 3, 2]）：%d\n", robII(nums1, 3));
    printf("环形打家劫舍的最大金额（[1, 2, 3, 1]）：%d\n", robII(nums2, 4));
    return 0;
}
