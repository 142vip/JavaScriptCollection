#include <stdio.h>

/**
 * 数组中出现次数超过一半的数字
 * 思路：摩尔投票法，用候选值与票数两两抵消不同的数字，票数为 0 时更换候选值，遍历结束后剩下的候选值即为答案
 * 时间复杂度 O(n)，空间复杂度 O(1)
 */

/**
 * 找出出现次数超过数组长度一半的数字
 */
static int moreThanHalfNum(const int *numbers, int length) {
    int candidate = numbers[0];
    int count = 0;
    for (int i = 0; i < length; i++) {
        int num = numbers[i];
        if (count == 0) {
            candidate = num;
            count = 1;
        }
        else if (num == candidate) {
            count++;
        }
        else {
            count--;
        }
    }
    return candidate;
}

int main(void) {
    int numbers[] = {1, 2, 3, 2, 2};
    int length = (int)(sizeof(numbers) / sizeof(numbers[0]));
    printf("出现次数超过一半的数字：%d\n", moreThanHalfNum(numbers, length));
    return 0;
}
