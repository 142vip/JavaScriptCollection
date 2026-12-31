/**
 * 剪绳子
 * 思路：尽量多剪长度为 3 的段，余数为 1 时拿出一段 3 和 1 合成 2×2，余数为 2 时直接保留 2
 * 时间复杂度 O(n)，空间复杂度 O(1)
 */
public class CutRope {
    /**
     * 把长度为 n 的绳子剪成多段，求最大乘积
     * 长度最大为 60，乘积可能超过 32 位，使用 long
     */
    public static long cutRope(int number) {
        // 至少剪一刀，长度不超过 3 时只能剪成 1 和 n - 1
        if (number <= 1) {
            return 0;
        }
        if (number <= 3) {
            return number - 1;
        }
        int parts = number / 3;
        int rest = number % 3;
        long result = 1;
        if (rest == 1) {
            // 余数为 1 时，最后一个 3 和 1 改为 2×2
            parts--;
            result = 4;
        } else if (rest == 2) {
            result = 2;
        }
        for (int i = 0; i < parts; i++) {
            result *= 3;
        }
        return result;
    }

    public static void main(String[] args) {
        System.out.println("绳长 8 的最大乘积：" + cutRope(8));
    }
}
