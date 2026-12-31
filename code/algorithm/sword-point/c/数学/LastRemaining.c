#include <stdio.h>

/**
 * 圆圈中最后剩下的数
 * 思路：约瑟夫环递推公式 f(i) = (f(i - 1) + m) % i，从只剩 1 人时的位置 0 反推回 n 人
 * 时间复杂度 O(n)，空间复杂度 O(1)
 */

/**
 * 约瑟夫环问题，求最后剩下的数字
 */
static int lastRemaining(int n, int m) {
    if (n <= 0 || m <= 0) {
        return -1;
    }
    // f(1, m) = 0
    int result = 0;
    for (int i = 2; i <= n; i++) {
        result = (int)(((long long)result + m) % i);
    }
    return result;
}

int main(void) {
    printf("最后剩下的数字：%d\n", lastRemaining(5, 3));
    return 0;
}
