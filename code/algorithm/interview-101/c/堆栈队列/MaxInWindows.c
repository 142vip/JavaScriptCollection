#include <stdio.h>

/**
 * 滑动窗口的最大值
 * 思路：单调递减队列存放下标，右移时弹出队尾比当前值小的下标，队头滑出窗口时移除，队头即为每个窗口的最大值
 * 时间复杂度 O(n)，空间复杂度 O(n)
 */

#define MAX_LENGTH 100

/**
 * 求每个滑动窗口中的最大值，返回结果数量
 */
static int maxInWindows(const int *num, int length, int size, int *result) {
    if (size <= 0 || size > length)
        return 0;
    int deque[MAX_LENGTH];
    int head = 0;
    int tail = 0;
    int count = 0;
    for (int i = 0; i < length; i++) {
        while (tail > head && num[deque[tail - 1]] <= num[i])
            tail--;
        deque[tail++] = i;
        if (deque[head] <= i - size)
            head++;
        if (i >= size - 1)
            result[count++] = num[deque[head]];
    }
    return count;
}

int main(void) {
    int num[] = {2, 3, 4, 2, 6, 2, 5, 1};
    int result[MAX_LENGTH];
    int count = maxInWindows(num, 8, 3, result);
    printf("滑动窗口的最大值：[");
    for (int i = 0; i < count; i++)
        printf("%s%d", i == 0 ? "" : ", ", result[i]);
    printf("]\n");
    return 0;
}
