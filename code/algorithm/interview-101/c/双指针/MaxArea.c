#include <stdio.h>

/**
 * 盛水最多的容器
 * 思路：左右指针从两端向中间收缩，每次移动高度较小的一侧，过程中记录最大水量
 * 时间复杂度 O(n)，空间复杂度 O(1)
 */

/**
 * 计算容器能容纳的最大水量
 */
static int maxArea(const int *height, int length) {
    int left = 0;
    int right = length - 1;
    int result = 0;
    while (left < right) {
        int width = right - left;
        int minHeight = height[left] < height[right] ? height[left] : height[right];
        int area = width * minHeight;
        if (area > result)
            result = area;
        if (height[left] < height[right])
            left++;
        else
            right--;
    }
    return result;
}

int main(void) {
    int height[] = {1, 8, 6, 2, 5, 4, 8, 3, 7};
    int length = (int)(sizeof(height) / sizeof(height[0]));
    printf("容器能容纳的最大水量：%d\n", maxArea(height, length));
    return 0;
}
