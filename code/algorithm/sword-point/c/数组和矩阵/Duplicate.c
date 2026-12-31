#include <stdio.h>
#include <stdlib.h>

/**
 * 数组中重复的数字
 * 思路：元素取值在 0 ~ n-1，用一个标记数组记录是否出现过，第二次遇到即为重复
 * 时间复杂度 O(n)，空间复杂度 O(n)
 */

/**
 * 找出数组中任意一个重复的数字
 * 输入不合法或没有重复时返回 -1
 */
static int duplicate(const int numbers[], int n) {
    if (n <= 0) {
        return -1;
    }
    // 先校验元素范围是否合法
    for (int i = 0; i < n; i++) {
        if (numbers[i] < 0 || numbers[i] >= n) {
            return -1;
        }
    }
    int *seen = calloc((size_t)n, sizeof(int));
    int result = -1;
    for (int i = 0; i < n; i++) {
        if (seen[numbers[i]]) {
            result = numbers[i];
            break;
        }
        seen[numbers[i]] = 1;
    }
    free(seen);
    return result;
}

int main(void) {
    const int numbers[] = {2, 3, 1, 0, 2, 5, 3};
    printf("重复的数字：%d\n", duplicate(numbers, 7));
    return 0;
}
