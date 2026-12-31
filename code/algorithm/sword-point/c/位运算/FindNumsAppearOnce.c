#include <stdio.h>

/**
 * 数组中只出现一次的两个数字
 * 思路：整体异或得到两个目标数的异或值，取最低位的 1 分组，两组分别异或还原出两个数
 * 时间复杂度 O(n)，空间复杂度 O(1)
 */

/**
 * 找出数组中只出现一次的两个数字，按升序写入 result
 */
static void findNumsAppearOnce(const int nums[], int n, int result[2]) {
    // 全部异或，抵消出现两次的数
    int diff = 0;
    for (int i = 0; i < n; i++) {
        diff ^= nums[i];
    }
    // 取 diff 最低位的 1 作为分组依据
    int bit = diff & -diff;
    int a = 0;
    int b = 0;
    for (int i = 0; i < n; i++) {
        if ((nums[i] & bit) == 0) {
            a ^= nums[i];
        } else {
            b ^= nums[i];
        }
    }
    result[0] = a < b ? a : b;
    result[1] = a < b ? b : a;
}

int main(void) {
    const int nums[] = {1, 4, 1, 6};
    int result[2];
    findNumsAppearOnce(nums, 4, result);
    printf("只出现一次的两个数字：[%d, %d]\n", result[0], result[1]);
    return 0;
}
