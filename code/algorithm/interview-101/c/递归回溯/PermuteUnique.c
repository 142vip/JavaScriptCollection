#include <stdio.h>
#include <stdbool.h>

/**
 * 有重复项数字的全排列
 * 思路：先排序让相同数字相邻，回溯时同一层跳过与前一个相同且前一个未使用的数字，完成去重
 * 时间复杂度 O(n! × n)，空间复杂度 O(n!)
 */

#define MAX_RESULTS 100
#define MAX_LENGTH 10

/**
 * 升序插入排序
 */
static void sortAscending(int *arr, int length) {
    for (int i = 1; i < length; i++) {
        int current = arr[i];
        int j = i - 1;
        while (j >= 0 && arr[j] > current) {
            arr[j + 1] = arr[j];
            j--;
        }
        arr[j + 1] = current;
    }
}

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
        if (i > 0 && nums[i] == nums[i - 1] && !used[i - 1])
            continue;
        used[i] = true;
        path[depth] = nums[i];
        backtrack(nums, length, used, path, depth + 1, results, count);
        used[i] = false;
    }
}

/**
 * 求可能包含重复数字数组的所有不重复排列，结果写入 results 并返回数量
 */
static int permuteUnique(const int *nums, int length, int results[MAX_RESULTS][MAX_LENGTH]) {
    int sorted[MAX_LENGTH];
    for (int i = 0; i < length; i++)
        sorted[i] = nums[i];
    sortAscending(sorted, length);
    bool used[MAX_LENGTH];
    int path[MAX_LENGTH];
    for (int i = 0; i < length; i++)
        used[i] = false;
    int count = 0;
    backtrack(sorted, length, used, path, 0, results, &count);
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
    int nums[] = {1, 1, 2};
    int results[MAX_RESULTS][MAX_LENGTH];
    int count = permuteUnique(nums, 3, results);
    printf("数组 [1, 1, 2] 的所有不重复排列：");
    printResults(results, count, 3);
    return 0;
}
