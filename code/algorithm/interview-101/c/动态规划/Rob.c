#include <stdio.h>

/**
 * 打家劫舍(一)
 * 思路：dp[i] 表示偷到第 i 个房间时的最大金额，等于不偷当前房间与偷当前房间加前前个房间最大值中的较大者，用滚动变量优化空间
 * 时间复杂度 O(n)，空间复杂度 O(1)
 */

/**
 * 线性排列房间能偷到的最大金额
 */
static int rob(const int *nums, int length) {
    int previous = 0;
    int current = 0;
    for (int i = 0; i < length; i++) {
        int next = current > previous + nums[i] ? current : previous + nums[i];
        previous = current;
        current = next;
    }
    return current;
}

int main(void) {
    int nums[] = {2, 7, 9, 3, 1};
    int length = (int)(sizeof(nums) / sizeof(nums[0]));
    printf("打家劫舍的最大金额：%d\n", rob(nums, length));
    return 0;
}
