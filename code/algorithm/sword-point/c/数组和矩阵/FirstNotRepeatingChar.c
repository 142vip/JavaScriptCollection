#include <stdio.h>

/**
 * 第一个只出现一次的字符
 * 思路：先用计数数组统计每个字符出现的次数，再从头找到第一个计数为 1 的位置
 * 时间复杂度 O(n)，空间复杂度 O(1)（字符集固定）
 */

/**
 * 找到第一个只出现一次的字符的位置，不存在时返回 -1
 */
static int firstNotRepeatingChar(const char *str) {
    int counts[256] = {0};
    for (int i = 0; str[i] != '\0'; i++) {
        counts[(unsigned char)str[i]]++;
    }
    for (int i = 0; str[i] != '\0'; i++) {
        if (counts[(unsigned char)str[i]] == 1) {
            return i;
        }
    }
    return -1;
}

int main(void) {
    printf("第一个只出现一次的字符位置：%d\n", firstNotRepeatingChar("google"));
    return 0;
}
