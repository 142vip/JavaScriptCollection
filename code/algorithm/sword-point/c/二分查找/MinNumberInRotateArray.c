#include <stdio.h>

/**
 * 旋转数组的最小数字
 * 思路：二分比较中间元素与最右元素，决定最小值在左半段还是右半段，相等时右边界收缩一位
 * 时间复杂度 O(log n)，空间复杂度 O(1)
 */

/**
 * 求旋转数组的最小值
 */
static int minNumberInRotateArray(const int rotateArray[], int n) {
    int left = 0;
    int right = n - 1;
    while (left < right) {
        int mid = left + (right - left) / 2;
        if (rotateArray[mid] > rotateArray[right]) {
            // 最小值在右半段
            left = mid + 1;
        } else if (rotateArray[mid] < rotateArray[right]) {
            // 最小值在左半段
            right = mid;
        } else {
            // 相等时无法判断，只能缩小右边界
            right--;
        }
    }
    return rotateArray[left];
}

int main(void) {
    const int rotateArray[] = {3, 4, 5, 1, 2};
    int n = (int)(sizeof(rotateArray) / sizeof(rotateArray[0]));
    printf("旋转数组的最小值：%d\n", minNumberInRotateArray(rotateArray, n));
    return 0;
}
