#include <stdio.h>
#include <stdbool.h>

/**
 * 没有重复项数字的全排列
 * 思路：回溯枚举每个位置，跳过已使用的数字，选择后递归、返回时撤销选择
 * 时间复杂度 O(n!)，空间复杂度 O(n!)
 */

#define MAX_RESULTS 100
#define MAX_LENGTH 10

/**
 * 回溯枚举当前位置可以放置的数字
 */
static void backtrack(const int *nums, int length, bool *used, int *path, int depth, int results[MAX_RESULTS][MAX_LENGTH], int *count) {
    if (depth == length) {
        for (int i = 0; i < length; i++)
            results[*count][i] = path[i];
        (*count)++;
        return;
    }
    for (int i = 0; i < length; i++) {
        if (used[i])
            continue;
        used[i] = true;
        path[depth] = nums[i];
        backtrack(nums, length, used, path, depth + 1, results, count);
        used[i] = false;
    }
}

/**
 * 求不含重复数字数组的所有排列，结果写入 results 并返回数量
 */
static int permute(const int *nums, int length, int results[MAX_RESULTS][MAX_LENGTH]) {
    bool used[MAX_LENGTH];
    int path[MAX_LENGTH];
    for (int i = 0; i < length; i++)
        used[i] = false;
    int count = 0;
    backtrack(nums, length, used, path, 0, results, &count);
    return count;
}

/**
 * 打印所有排列
 */
static void printResults(int results[MAX_RESULTS][MAX_LENGTH], int count, int length) {
    printf("[");
    for (int i = 0; i < count; i++) {
        if (i > 0)
            printf(", ");
        printf("[");
        for (int j = 0; j < length; j++)
            printf("%s%d", j == 0 ? "" : ", ", results[i][j]);
        printf("]");
    }
    printf("]\n");
}

int main(void) {
    int nums[] = {1, 2, 3};
    int results[MAX_RESULTS][MAX_LENGTH];
    int count = permute(nums, 3, results);
    printf("数组 [1, 2, 3] 的所有排列：");
    printResults(results, count, 3);
    return 0;
}
