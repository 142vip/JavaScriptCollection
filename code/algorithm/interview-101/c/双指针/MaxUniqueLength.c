#include <stdio.h>

/**
 * 最长无重复子数组
 * 思路：滑动窗口维护不含重复元素的区间，右指针向右扩展，发现窗口内已有相同元素时左指针移动到重复元素的下一位
 * 时间复杂度 O(n^2)，空间复杂度 O(1)
 */

/**
 * 最长无重复子数组的长度
 */
static int maxUniqueLength(const int *arr, int length) {
    int left = 0;
    int maxLength = 0;
    for (int right = 0; right < length; right++) {
        for (int i = left; i < right; i++) {
            if (arr[i] == arr[right]) {
                left = i + 1;
                break;
            }
        }
        int current = right - left + 1;
        if (current > maxLength)
            maxLength = current;
    }
    return maxLength;
}

int main(void) {
    int arr[] = {2, 3, 4, 5};
    int length = (int)(sizeof(arr) / sizeof(arr[0]));
    printf("最长无重复子数组长度：%d\n", maxUniqueLength(arr, length));
    return 0;
}
