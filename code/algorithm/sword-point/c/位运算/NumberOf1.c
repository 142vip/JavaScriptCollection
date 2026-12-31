#include <stdio.h>

/**
 * 二进制中1的个数
 * 思路：value & (value - 1) 每次消掉最低位的 1，能消几次就有几个 1
 * 时间复杂度 O(log n)，空间复杂度 O(1)
 */

/**
 * 统计 32 位二进制表示中 1 的个数
 */
static int numberOf1(int n) {
    // 转为无符号整数，负数按补码参与运算
    unsigned int value = (unsigned int)n;
    int count = 0;
    while (value != 0) {
        // 每次消掉最低位的 1
        value &= value - 1;
        count++;
    }
    return count;
}

int main(void) {
    printf("10 的二进制中 1 的个数：%d\n", numberOf1(10));
    printf("-1 的二进制中 1 的个数：%d\n", numberOf1(-1));
    return 0;
}
