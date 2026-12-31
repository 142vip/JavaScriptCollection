#include <stdio.h>

/**
 * 分糖果问题
 * 思路：两次贪心遍历，从左往右保证左邻居约束，从右往左保证右邻居约束，每个位置取两侧约束的较大值
 * 时间复杂度 O(n)，空间复杂度 O(n)
 */

#define MAX_LENGTH 100

/**
 * 计算最少需要的糖果数量
 */
static int candy(const int *arr, int length) {
    if (length == 0)
        return 0;
    int left[MAX_LENGTH];
    int right[MAX_LENGTH];
    for (int i = 0; i < length; i++) {
        left[i] = 1;
        right[i] = 1;
    }
    for (int i = 1; i < length; i++) {
        if (arr[i] > arr[i - 1])
            left[i] = left[i - 1] + 1;
    }
    for (int i = length - 2; i >= 0; i--) {
        if (arr[i] > arr[i + 1])
            right[i] = right[i + 1] + 1;
    }
    int result = 0;
    for (int i = 0; i < length; i++)
        result += left[i] > right[i] ? left[i] : right[i];
    return result;
}

int main(void) {
    int arr1[] = {1, 1, 2};
    printf("孩子得分为 [1, 1, 2] 时最少需要的糖果数量：%d\n", candy(arr1, 3));
    int arr2[] = {1, 0, 2};
    printf("孩子得分为 [1, 0, 2] 时最少需要的糖果数量：%d\n", candy(arr2, 3));
    return 0;
}
