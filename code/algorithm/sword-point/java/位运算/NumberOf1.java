/**
 * 二进制中1的个数
 * 思路：n & (n - 1) 每次消掉最低位的 1，能消几次就有几个 1
 * 时间复杂度 O(log n)，空间复杂度 O(1)
 */
public class NumberOf1 {
    /**
     * 统计 32 位二进制表示中 1 的个数
     */
    public static int numberOf1(int n) {
        int count = 0;
        while (n != 0) {
            // 每次消掉最低位的 1
            n &= n - 1;
            count++;
        }
        return count;
    }

    public static void main(String[] args) {
        System.out.println("10 的二进制中 1 的个数：" + numberOf1(10));
        System.out.println("-1 的二进制中 1 的个数：" + numberOf1(-1));
    }
}
