#include <stdio.h>
#include <string.h>

/**
 * 旋转数组
 * 思路：三次反转法，先反转整个数组，再反转前 k 个元素，最后反转剩下的 n - k 个元素
 * 时间复杂度 O(n)，空间复杂度 O(1)（除返回数组外）
 */

#define MAX_LENGTH 100

/**
 * 反转数组指定区间
 */
static void reverseRange(int *arr, int start, int end) {
    int left = start;
    int right = end;
    while (left < right) {
        int temp = arr[left];
        arr[left] = arr[right];
        arr[right] = temp;
        left++;
        right--;
    }
}

/**
 * 将数组循环向右移 k 位，结果写入 result 并返回长度
 */
static int rotateArray(const int *nums, int length, int k, int *result) {
    if (length == 0)
        return 0;
    memcpy(result, nums, sizeof(int) * length);
    int step = k % length;
    if (step == 0)
        return length;
    reverseRange(result, 0, length - 1);
    reverseRange(result, 0, step - 1);
    reverseRange(result, step, length - 1);
    return length;
}

/**
 * 打印数组
 */
static void printArray(const int *arr, int length) {
    printf("[");
    for (int i = 0; i < length; i++)
        printf("%s%d", i == 0 ? "" : ", ", arr[i]);
    printf("]\n");
}

int main(void) {
    int nums[] = {1, 2, 3, 4, 5};
    int result[MAX_LENGTH];
    int count1 = rotateArray(nums, 5, 2, result);
    printf("数组 [1, 2, 3, 4, 5] 向右旋转 2 位的结果：");
    printArray(result, count1);
    int count2 = rotateArray(nums, 5, 7, result);
    printf("数组 [1, 2, 3, 4, 5] 向右旋转 7 位的结果：");
    printArray(result, count2);
    return 0;
}
