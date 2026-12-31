#include <stdio.h>

/**
 * 构建乘积数组
 * 思路：先正向遍历求出每个位置左侧元素的乘积，再反向遍历乘上右侧元素的乘积，全程不使用除法
 * 时间复杂度 O(n)，空间复杂度 O(n)
 */

/**
 * 构建乘积数组，B[i] 为 A 中除下标 i 外所有元素的乘积
 */
static void multiply(const int A[], int n, int B[]) {
    // 先计算每个位置左侧所有元素的乘积
    int prefix = 1;
    for (int i = 0; i < n; i++) {
        B[i] = prefix;
        prefix *= A[i];
    }
    // 再乘以右侧所有元素的乘积
    int suffix = 1;
    for (int i = n - 1; i >= 0; i--) {
        B[i] *= suffix;
        suffix *= A[i];
    }
}

int main(void) {
    const int A[] = {1, 2, 3, 4, 5};
    int B[5] = {0};
    multiply(A, 5, B);
    printf("乘积数组：[");
    for (int i = 0; i < 5; i++) {
        if (i > 0) {
            printf(", ");
        }
        printf("%d", B[i]);
    }
    printf("]\n");
    return 0;
}
