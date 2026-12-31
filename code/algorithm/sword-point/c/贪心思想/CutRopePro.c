#include <stdio.h>

#define MOD 998244353LL

/**
 * 剪绳子（进阶版）
 * 思路：尽量多剪长度为 3 的段，余数为 1 时改剪两段 2，乘方用快速幂取模计算
 * 时间复杂度 O(log n)，空间复杂度 O(1)
 */

/**
 * 快速幂取模
 */
static long long modPow(long long base, long long exponent) {
    long long result = 1;
    long long current = base % MOD;
    long long exp = exponent;
    while (exp > 0) {
        if (exp % 2 == 1) {
            result = (result * current) % MOD;
        }
        current = (current * current) % MOD;
        exp /= 2;
    }
    return result;
}

/**
 * 把长度为 n 的绳子剪成多段，求最大乘积对 998244353 取模的结果
 */
static long long cutRopePro(long long n) {
    if (n <= 1) {
        return 0;
    }
    if (n <= 3) {
        return n - 1;
    }
    long long parts = n / 3;
    long long rest = n % 3;
    long long exp = rest == 1 ? parts - 1 : parts;
    long long result = modPow(3, exp);
    if (rest == 1) {
        result = (result * 4) % MOD;
    } else if (rest == 2) {
        result = (result * 2) % MOD;
    }
    return result;
}

int main(void) {
    printf("绳长 8 的最大乘积（取模）：%lld\n", cutRopePro(8));
    return 0;
}
