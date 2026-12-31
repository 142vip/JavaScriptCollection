#include <stdio.h>
#include <stdlib.h>

#define MOD 1000000007

/**
 * 数组中的逆序对
 * 思路：在归并排序的合并过程中统计逆序对，右半部分元素出列时，左半部分剩余元素都比它大
 * 时间复杂度 O(n log n)，空间复杂度 O(n)
 */

/**
 * 对 nums[left..right] 归并排序并把逆序对数量累加到 count
 */
static void mergeSort(int nums[], int buffer[], int left, int right, long long *count) {
    if (left >= right) {
        return;
    }
    int mid = left + (right - left) / 2;
    mergeSort(nums, buffer, left, mid, count);
    mergeSort(nums, buffer, mid + 1, right, count);

    int i = left;
    int j = mid + 1;
    int k = left;
    while (i <= mid && j <= right) {
        if (nums[i] <= nums[j]) {
            buffer[k++] = nums[i++];
        } else {
            // 右半部分出列时，左半部分剩余元素都比它大
            *count = (*count + mid - i + 1) % MOD;
            buffer[k++] = nums[j++];
        }
    }
    while (i <= mid) {
        buffer[k++] = nums[i++];
    }
    while (j <= right) {
        buffer[k++] = nums[j++];
    }
    // 写回原数组，供上层合并使用
    for (int t = left; t <= right; t++) {
        nums[t] = buffer[t];
    }
}

/**
 * 统计数组中的逆序对个数，对 1000000007 取模
 */
static long long inversePairs(int nums[], int n) {
    int *buffer = malloc((size_t)(n > 0 ? n : 1) * sizeof(int));
    long long count = 0;
    mergeSort(nums, buffer, 0, n - 1, &count);
    free(buffer);
    return count;
}

int main(void) {
    int nums[] = {1, 2, 3, 4, 5, 6, 7, 0};
    printf("逆序对个数：%lld\n", inversePairs(nums, 8));
    return 0;
}
