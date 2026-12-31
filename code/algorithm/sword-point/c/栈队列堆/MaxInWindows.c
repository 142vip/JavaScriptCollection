#include <stdio.h>
#include <stdlib.h>

/**
 * 滑动窗口的最大值
 * 思路：用单调递减队列保存下标，队头始终是窗口最大值，新元素入队前弹出比它小的队尾
 * 时间复杂度 O(n)，空间复杂度 O(size)
 */

/**
 * 求每个滑动窗口的最大值并写入 result，返回结果个数
 */
static int maxInWindows(const int num[], int n, int size, int result[]) {
    if (n == 0 || size <= 0 || size > n) {
        return 0;
    }
    // 存下标的单调递减队列
    int *deque = malloc((size_t)n * sizeof(int));
    int head = 0;
    int tail = 0;
    int count = 0;
    for (int i = 0; i < n; i++) {
        // 队头下标滑出窗口则移除
        while (head < tail && deque[head] <= i - size) {
            head++;
        }
        // 队尾元素小于等于当前元素时，不可能再成为最大值
        while (head < tail && num[deque[tail - 1]] <= num[i]) {
            tail--;
        }
        deque[tail++] = i;
        if (i >= size - 1) {
            result[count++] = num[deque[head]];
        }
    }
    free(deque);
    return count;
}

int main(void) {
    const int num[] = {2, 3, 4, 2, 6, 2, 5, 1};
    int result[6] = {0};
    int count = maxInWindows(num, 8, 3, result);
    printf("滑动窗口最大值：[");
    for (int i = 0; i < count; i++) {
        if (i > 0) {
            printf(", ");
        }
        printf("%d", result[i]);
    }
    printf("]\n");
    return 0;
}
