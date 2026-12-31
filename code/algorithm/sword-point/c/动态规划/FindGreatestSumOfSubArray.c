#include <stdio.h>

/**
 * 连续子数组的最大和
 * 思路：动态规划，currentSum 表示以当前元素结尾的子数组最大和，为负贡献时从当前元素重新开始
 * 时间复杂度 O(n)，空间复杂度 O(1)
 */

/**
 * 求连续子数组的最大和
 */
static int findGreatestSumOfSubArray(const int array[], int n) {
    if (n == 0) {
        return 0;
    }
    // 初始值取第一个元素，数组全为负数时也正确
    int maxSum = array[0];
    int currentSum = array[0];
    for (int i = 1; i < n; i++) {
        // 前面累计为负贡献时，从当前元素重新开始
        int extend = currentSum + array[i];
        currentSum = array[i] > extend ? array[i] : extend;
        if (currentSum > maxSum) {
            maxSum = currentSum;
        }
    }
    return maxSum;
}

int main(void) {
    const int array[] = {1, -2, 3, 10, -4, 7, 2, -5};
    printf("连续子数组的最大和：%d\n", findGreatestSumOfSubArray(array, 8));
    return 0;
}
