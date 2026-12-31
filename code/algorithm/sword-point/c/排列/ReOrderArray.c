#include <stdio.h>

/**
 * 调整数组顺序使奇数位于偶数前面
 * 思路：先按原顺序收集所有奇数，再按原顺序收集所有偶数，天然保持相对位置不变
 * 时间复杂度 O(n)，空间复杂度 O(n)
 */

/**
 * 调整数组顺序，奇数在前、偶数在后，保持相对顺序不变
 */
static void reOrderArray(const int array[], int n, int result[]) {
    int index = 0;
    // 先放奇数
    for (int i = 0; i < n; i++) {
        if (array[i] % 2 != 0) {
            result[index++] = array[i];
        }
    }
    // 再放偶数
    for (int i = 0; i < n; i++) {
        if (array[i] % 2 == 0) {
            result[index++] = array[i];
        }
    }
}

int main(void) {
    const int array[] = {1, 2, 3, 4};
    int result[4] = {0};
    reOrderArray(array, 4, result);
    printf("调整后的数组：[");
    for (int i = 0; i < 4; i++) {
        if (i > 0) {
            printf(", ");
        }
        printf("%d", result[i]);
    }
    printf("]\n");
    return 0;
}
