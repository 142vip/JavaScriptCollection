/**
 * 整数中 1 出现的次数
 * 思路：按位统计，分别计算每一位上 1 出现的次数，由高位、当前位、低位三部分决定
 * 时间复杂度 O(log n)，空间复杂度 O(1)
 */
public class NumberOf1Between1AndN {
    /**
     * 统计 1 到 n 的十进制表示中 1 出现的次数
     */
    public static long numberOf1Between1AndN(int n) {
        if (n <= 0) {
            return 0;
        }
        long count = 0;
        // factor 表示当前正在统计的数位
        for (long factor = 1; factor <= n; factor *= 10) {
            long lower = n % factor;
            long current = (n / factor) % 10;
            long higher = n / (factor * 10);
            count += higher * factor;
            if (current == 1) {
                count += lower + 1;
            } else if (current > 1) {
                count += factor;
            }
        }
        return count;
    }

    public static void main(String[] args) {
        System.out.println("1 到 13 中 1 出现的次数：" + numberOf1Between1AndN(13));
    }
}
