#include <stdio.h>

/**
 * 扑克牌顺子
 * 思路：排序后统计大小王（0）的个数，再看非 0 牌之间的空隙总数能否被大小王补齐
 * 时间复杂度 O(n^2)，空间复杂度 O(1)（牌数固定为 5）
 */

/**
 * 判断 5 张扑克牌能否组成顺子
 */
static int isContinuous(const int numbers[], int n) {
    if (n != 5) {
        return 0;
    }
    // 复制一份再排序，避免修改调用方数组
    int sorted[5];
    for (int i = 0; i < n; i++) {
        sorted[i] = numbers[i];
    }
    for (int i = 1; i < n; i++) {
        int temp = sorted[i];
        int j = i - 1;
        while (j >= 0 && sorted[j] > temp) {
            sorted[j + 1] = sorted[j];
            j--;
        }
        sorted[j + 1] = temp;
    }

    // 统计大小王（0）的个数
    int jokers = 0;
    while (jokers < n && sorted[jokers] == 0) {
        jokers++;
    }
    int gaps = 0;
    for (int i = jokers + 1; i < n; i++) {
        int diff = sorted[i] - sorted[i - 1];
        // 有重复牌，无法组成顺子
        if (diff == 0) {
            return 0;
        }
        gaps += diff - 1;
    }
    return gaps <= jokers;
}

int main(void) {
    const int numbers[] = {1, 3, 0, 5, 0};
    printf("能否组成顺子：%s\n", isContinuous(numbers, 5) ? "true" : "false");
    return 0;
}
