/**
 * 剪绳子（进阶版）
 * 思路：尽量多剪长度为 3 的段，余数为 1 时改剪两段 2，乘方用快速幂取模计算
 * 时间复杂度 O(log n)，空间复杂度 O(1)
 */
public class CutRopePro {
    private static final long MOD = 998244353L;

    /**
     * 快速幂取模
     */
    private static long modPow(long base, long exponent) {
        long result = 1;
        long current = base % MOD;
        long exp = exponent;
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
    public static long cutRopePro(long n) {
        if (n <= 1) {
            return 0;
        }
        if (n <= 3) {
            return n - 1;
        }
        long parts = n / 3;
        long rest = n % 3;
        long exp = rest == 1 ? parts - 1 : parts;
        long result = modPow(3, exp);
        if (rest == 1) {
            result = (result * 4) % MOD;
        } else if (rest == 2) {
            result = (result * 2) % MOD;
        }
        return result;
    }

    public static void main(String[] args) {
        System.out.println("绳长 8 的最大乘积（取模）：" + cutRopePro(8));
    }
}
