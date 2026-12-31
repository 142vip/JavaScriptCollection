#include <stdio.h>

/**
 * 接雨水问题
 * 思路：左右双指针从两端向中间收缩，分别维护左右两侧的最大高度，较小一侧的柱子贡献为当前最大高度减去自身高度
 * 时间复杂度 O(n)，空间复杂度 O(1)
 */

/**
 * 计算能接到的雨水总量
 */
static int trap(const int *height, int length) {
    int left = 0;
    int right = length - 1;
    int leftMax = 0;
    int rightMax = 0;
    int result = 0;
    while (left < right) {
        if (height[left] > leftMax)
            leftMax = height[left];
        if (height[right] > rightMax)
            rightMax = height[right];
        if (leftMax < rightMax) {
            result += leftMax - height[left];
            left++;
        }
        else {
            result += rightMax - height[right];
            right--;
        }
    }
    return result;
}

int main(void) {
    int height[] = {0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1};
    int length = (int)(sizeof(height) / sizeof(height[0]));
    printf("能接到的雨水总量：%d\n", trap(height, length));
    return 0;
}
