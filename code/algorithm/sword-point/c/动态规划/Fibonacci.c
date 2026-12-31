#include <stdio.h>

/**
 * 斐波那契数列
 * 思路：用两个滚动变量保存前两项，从第 3 项递推到第 n 项
 * 时间复杂度 O(n)，空间复杂度 O(1)
 */

/**
 * 计算斐波那契数列的第 n 项
 */
static int fibonacci(int n) {
    if (n <= 0) {
        return 0;
    }
    if (n <= 2) {
        return 1;
    }
    int prev = 1;
    int curr = 1;
    for (int i = 3; i <= n; i++) {
        int next = prev + curr;
        prev = curr;
        curr = next;
    }
    return curr;
}

int main(void) {
    printf("斐波那契数列第 10 项：%d\n", fibonacci(10));
    return 0;
}
