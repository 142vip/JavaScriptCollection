/**
 * 买卖股票的最好时机(二)
 * 思路：可以多次交易时，把所有相邻两天的正收益累加即可获得最大利润
 * 时间复杂度 O(n)，空间复杂度 O(1)
 */
public class MaxProfitII {
    /**
     * 最多多次交易的最大利润
     */
    public static int maxProfitII(int[] prices) {
        int max = 0;
        for (int i = 1; i < prices.length; i++) {
            if (prices[i] > prices[i - 1]) {
                max += prices[i] - prices[i - 1];
            }
        }
        return max;
    }

    public static void main(String[] args) {
        int[] prices = {8, 9, 2, 5, 4, 7, 1};
        System.out.println("买卖股票的最好时机(二)最大利润：" + maxProfitII(prices));
    }
}
