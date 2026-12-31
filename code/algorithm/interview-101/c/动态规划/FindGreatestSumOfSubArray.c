#include <stdio.h>

/**
 * 连续子数组的最大和
 * 思路：遍历数组维护以当前元素结尾的子数组最大和，遇到更小的历史值就丢弃重开
 * 时间复杂度 O(n)，空间复杂度 O(1)
 */

/**
 * 连续子数组的最大和
 */
static int findGreatestSumOfSubArray(const int *array, int length) {
    int current = array[0];
    int max = array[0];
    for (int i = 1; i < length; i++) {
        int sum = current + array[i];
        current = array[i] > sum ? array[i] : sum;
        if (current > max)
            max = current;
    }
    return max;
}

int main(void) {
    int array[8] = {1, -2, 3, 10, -4, 7, 2, -5};
    printf("连续子数组的最大和：%d\n", findGreatestSumOfSubArray(array, 8));
    return 0;
}
