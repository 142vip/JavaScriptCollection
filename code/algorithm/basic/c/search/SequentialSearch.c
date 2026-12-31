#include <stdio.h>

/**
 * 顺序查找（线性查找）
 * 思路：从数组首元素开始逐个比较关键字，命中就返回下标
 * 时间复杂度 O(n)，空间复杂度 O(1)，对有序性没有要求
 */

/**
 * 在数组中顺序查找目标关键字，返回下标，未找到返回 -1
 */
static int sequentialSearch(const int *a, int n, int key) {
    for (int i = 0; i < n; i++) {
        if (a[i] == key)
            return i; // 找到目标，返回下标
    }
    return -1; // 遍历结束仍未找到
}

int main(void) {
    const int a[] = {7, 10, 13, 16, 19, 29, 32, 33, 37, 41, 43};
    const int n = (int)(sizeof(a) / sizeof(a[0]));
    const int keys[] = {32, 11};
    for (int i = 0; i < 2; i++) {
        int pos = sequentialSearch(a, n, keys[i]);
        if (pos == -1)
            printf("查找 %d 失败\n", keys[i]);
        else
            printf("查找 %d 成功，下标 %d\n", keys[i], pos);
    }
    return 0;
}
