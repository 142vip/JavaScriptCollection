/**
 * 兑换零钱(一)
 * 思路：dp[i] 表示凑出金额 i 所需的最少硬币数，枚举每种硬币由 dp[i - coin] 转移得到
 * 时间复杂度 O(aim * n)，空间复杂度 O(aim)
 */
public class MinMoney {
    /**
     * 凑出目标金额所需的最少硬币数
     */
    public static int minMoney(int[] arr, int aim) {
        int inf = 1000000;
        int[] dp = new int[aim + 1];
        dp[0] = 0;
        for (int i = 1; i <= aim; i++) {
            dp[i] = inf;
        }
        for (int i = 1; i <= aim; i++) {
            for (int coin : arr) {
                if (coin <= i && dp[i - coin] + 1 < dp[i]) {
                    dp[i] = dp[i - coin] + 1;
                }
            }
        }
        return dp[aim] == inf ? -1 : dp[aim];
    }

    public static void main(String[] args) {
        System.out.println("兑换 11 元所需的最少硬币数：" + minMoney(new int[]{1, 2, 5}, 11));
        System.out.println("兑换 3 元所需的最少硬币数：" + minMoney(new int[]{5, 20}, 3));
    }
}
