#include <stdio.h>

/**
 * 和为 S 的两个数字
 * 思路：升序数组上用左右指针向中间夹逼，命中即返回，天然是乘积最小的一组
 * 时间复杂度 O(n)，空间复杂度 O(1)
 */

/**
 * 在升序数组中找出和为 sum 的两个数
 * 找到时写入 result 并返回 1，找不到返回 0
 */
static int findNumbersWithSum(const int array[], int n, int sum, int result[2]) {
    int left = 0;
    int right = n - 1;
    while (left < right) {
        int current = array[left] + array[right];
        if (current == sum) {
            result[0] = array[left];
            result[1] = array[right];
            return 1;
        }
        if (current < sum) {
            left++;
        } else {
            right--;
        }
    }
    return 0;
}

int main(void) {
    const int array[] = {1, 2, 4, 7, 11, 15};
    int result[2] = {0, 0};
    if (findNumbersWithSum(array, 6, 15, result)) {
        printf("和为 15 的两个数字：[%d, %d]\n", result[0], result[1]);
    }
    if (!findNumbersWithSum(array, 6, 100, result)) {
        printf("不存在时的结果：[]\n");
    }
    return 0;
}
