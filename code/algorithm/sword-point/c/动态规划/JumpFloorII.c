#include <stdio.h>

/**
 * 变态跳台阶
 * 思路：每次可跳 1 到 n 级，跳法数为 2 的 n-1 次方，用移位代替乘方
 * 时间复杂度 O(1)，空间复杂度 O(1)
 */

/**
 * 跳 n 级台阶的跳法数，每次可跳 1 到 n 级
 */
static int jumpFloorII(int number) {
    if (number <= 0) {
        return 0;
    }
    return 1 << (number - 1);
}

int main(void) {
    printf("跳上 4 级台阶的跳法数：%d\n", jumpFloorII(4));
    return 0;
}
