#include <stdio.h>

/**
 * 数组中出现次数超过一半的数字
 * 思路：摩尔投票法，不同数字两两抵消，最后留下的候选值再遍历一次确认是否真的超过一半
 * 时间复杂度 O(n)，空间复杂度 O(1)
 */

/**
 * 找出出现次数超过数组长度一半的数字，不存在时返回 0
 */
static int moreThanHalfNum(const int numbers[], int n) {
    if (n == 0) {
        return 0;
    }
    // 摩尔投票：不同数字两两抵消
    int candidate = numbers[0];
    int count = 0;
    for (int i = 0; i < n; i++) {
        if (count == 0) {
            candidate = numbers[i];
            count = 1;
        } else if (numbers[i] == candidate) {
            count++;
        } else {
            count--;
        }
    }
    // 再遍历一次确认出现次数
    int times = 0;
    for (int i = 0; i < n; i++) {
        if (numbers[i] == candidate) {
            times++;
        }
    }
    return times * 2 > n ? candidate : 0;
}

int main(void) {
    const int numbers[] = {1, 2, 3, 2, 2, 2, 5, 4, 2};
    printf("出现次数超过一半的数字：%d\n", moreThanHalfNum(numbers, 9));
    return 0;
}
