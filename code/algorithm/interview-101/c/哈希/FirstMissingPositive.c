#include <stdio.h>
#include <string.h>

/**
 * 缺失的第一个正整数
 * 思路：原地哈希，把数值在 1 ~ n 范围内的数字交换到下标为数值减一的位置，再从头找到第一个不在对应位置的下标，其加一即为答案
 * 时间复杂度 O(n)，空间复杂度 O(1)
 */

#define MAX_LENGTH 100

/**
 * 找出数组中没有出现的最小正整数
 */
static int firstMissingPositive(const int *array, int length) {
    int nums[MAX_LENGTH];
    memcpy(nums, array, (size_t)length * sizeof(int));
    for (int i = 0; i < length; i++) {
        while (nums[i] > 0 && nums[i] <= length && nums[nums[i] - 1] != nums[i]) {
            int target = nums[i] - 1;
            int temp = nums[target];
            nums[target] = nums[i];
            nums[i] = temp;
        }
    }
    for (int i = 0; i < length; i++) {
        if (nums[i] != i + 1)
            return i + 1;
    }
    return length + 1;
}

int main(void) {
    int first[] = {1, 0, 2};
    int second[] = {-2, 3, 1};
    printf("数组 [1, 0, 2] 缺失的第一个正整数：%d\n", firstMissingPositive(first, 3));
    printf("数组 [-2, 3, 1] 缺失的第一个正整数：%d\n", firstMissingPositive(second, 3));
    return 0;
}
