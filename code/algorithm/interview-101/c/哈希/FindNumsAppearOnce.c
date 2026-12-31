#include <stdio.h>

/**
 * 数组中只出现一次的两个数字
 * 思路：全体异或得到两个目标数字的异或和，取最低位的 1 作为分组依据，将数组分成两组分别异或得到两个数字，最后按升序返回
 * 时间复杂度 O(n)，空间复杂度 O(1)
 */

/**
 * 找出数组中只出现一次的两个数字，按升序写入 result
 */
static void findNumsAppearOnce(const int *array, int length, int *result) {
    int xor = 0;
    for (int i = 0; i < length; i++)
        xor ^= array[i];
    int bit = 1;
    while ((xor & bit) == 0)
        bit <<= 1;
    int first = 0;
    int second = 0;
    for (int i = 0; i < length; i++) {
        if ((array[i] & bit) == 0)
            first ^= array[i];
        else
            second ^= array[i];
    }
    if (first < second) {
        result[0] = first;
        result[1] = second;
    }
    else {
        result[0] = second;
        result[1] = first;
    }
}

int main(void) {
    int array[] = {1, 4, 1, 6};
    int length = (int)(sizeof(array) / sizeof(array[0]));
    int result[2];
    findNumsAppearOnce(array, length, result);
    printf("只出现一次的两个数字：[%d, %d]\n", result[0], result[1]);
    return 0;
}
