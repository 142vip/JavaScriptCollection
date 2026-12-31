#include <stdio.h>
#include <stdlib.h>

/**
 * 丑数
 * 思路：维护三个指针分别指向待乘 2、3、5 的丑数下标，每次取最小值追加，相等时指针都要后移避免重复
 * 时间复杂度 O(n)，空间复杂度 O(n)
 */

/**
 * 求第 n 个丑数，返回值使用 long long 避免序号较大时溢出
 */
static long long getUglyNumber(int index) {
    if (index <= 0) {
        return 0;
    }
    long long *ugly = malloc((size_t)index * sizeof(long long));
    ugly[0] = 1;
    // 三个指针分别记录待乘 2、3、5 的丑数下标
    int i2 = 0;
    int i3 = 0;
    int i5 = 0;
    int count = 1;
    while (count < index) {
        long long next2 = ugly[i2] * 2;
        long long next3 = ugly[i3] * 3;
        long long next5 = ugly[i5] * 5;
        long long next = next2 < next3 ? next2 : next3;
        if (next5 < next) {
            next = next5;
        }
        ugly[count++] = next;
        // 相等时都要后移，避免生成重复的丑数
        if (next == next2) {
            i2++;
        }
        if (next == next3) {
            i3++;
        }
        if (next == next5) {
            i5++;
        }
    }
    long long result = ugly[index - 1];
    free(ugly);
    return result;
}

int main(void) {
    printf("第 7 个丑数：%lld\n", getUglyNumber(7));
    return 0;
}
