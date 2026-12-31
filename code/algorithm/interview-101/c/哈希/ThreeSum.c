#include <stdio.h>

/**
 * 三数之和
 * 思路：排序后固定第一个数，再用左右双指针寻找另外两个数，三数之和为 0 时记录并对左右去重，注意三处去重
 * 时间复杂度 O(n^2)，空间复杂度 O(n)
 */

#define MAX_LENGTH 100
#define MAX_RESULTS 100

/**
 * 升序插入排序
 */
static void sortAscending(int *nums, int length) {
    for (int i = 1; i < length; i++) {
        int current = nums[i];
        int j = i - 1;
        while (j >= 0 && nums[j] > current) {
            nums[j + 1] = nums[j];
            j--;
        }
        nums[j + 1] = current;
    }
}

/**
 * 找出所有和为 0 且不重复的三元组，返回三元组数量
 */
static int threeSum(const int *num, int length, int result[MAX_RESULTS][3]) {
    int nums[MAX_LENGTH];
    for (int i = 0; i < length; i++)
        nums[i] = num[i];
    sortAscending(nums, length);
    int count = 0;
    for (int i = 0; i < length - 2; i++) {
        if (i > 0 && nums[i] == nums[i - 1])
            continue;
        int left = i + 1;
        int right = length - 1;
        while (left < right) {
            int sum = nums[i] + nums[left] + nums[right];
            if (sum == 0) {
                result[count][0] = nums[i];
                result[count][1] = nums[left];
                result[count][2] = nums[right];
                count++;
                while (left < right && nums[left] == nums[left + 1])
                    left++;
                while (left < right && nums[right] == nums[right - 1])
                    right--;
                left++;
                right--;
            }
            else if (sum < 0) {
                left++;
            }
            else {
                right--;
            }
        }
    }
    return count;
}

/**
 * 按 [[a, b, c], ...] 格式打印三元组
 */
static void printTriples(int result[MAX_RESULTS][3], int count) {
    printf("[");
    for (int i = 0; i < count; i++)
        printf("%s[%d, %d, %d]", i == 0 ? "" : ", ", result[i][0], result[i][1], result[i][2]);
    printf("]");
}

int main(void) {
    int first[] = {-1, 0, 1, 2, -1, -4};
    int second[] = {1, 2, 3};
    int results[MAX_RESULTS][3];
    int count = threeSum(first, 6, results);
    printf("所有和为 0 的三元组：");
    printTriples(results, count);
    printf("\n");
    count = threeSum(second, 3, results);
    printf("数组 [1, 2, 3] 中和为 0 的三元组：");
    printTriples(results, count);
    printf("\n");
    return 0;
}
