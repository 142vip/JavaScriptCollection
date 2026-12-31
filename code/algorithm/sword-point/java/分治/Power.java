/**
 * 数值的整数次方
 * 思路：快速幂，把指数按二进制逐位处理，当前位为 1 就乘入结果，每轮底数平方
 * 时间复杂度 O(log|exponent|)，空间复杂度 O(1)
 */
public class Power {
    /**
     * 计算 base 的 exponent 次方
     */
    public static double power(double base, int exponent) {
        if (exponent == 0) {
            return 1.0;
        }
        double result = 1.0;
        double current = base;
        int exp = Math.abs(exponent);
        // 快速幂：指数按二进制逐位处理
        while (exp > 0) {
            if (exp % 2 == 1) {
                result *= current;
            }
            current *= current;
            exp /= 2;
        }
        return exponent < 0 ? 1.0 / result : result;
    }

    public static void main(String[] args) {
        System.out.println(String.format("2.0 的 3 次方：%.6f", power(2.0, 3)));
        System.out.println(String.format("2.0 的 -2 次方：%.6f", power(2.0, -2)));
    }
}
