/**
 * 买卖股票的最好时机(一)
 * 思路：一次遍历，维护当前最小价格，用当前价格减去最小价格更新最大利润
 * 时间复杂度 O(n)，空间复杂度 O(1)
 */
public class MaxProfit {
    /**
     * 最多一次交易的最大利润
     */
    public static int maxProfit(int[] prices) {
        if (prices.length == 0) {
            return 0;
        }
        int minPrice = prices[0];
        int max = 0;
        for (int i = 1; i < prices.length; i++) {
            max = Math.max(max, prices[i] - minPrice);
            minPrice = Math.min(minPrice, prices[i]);
        }
        return max;
    }

    public static void main(String[] args) {
        int[] prices = {8, 9, 2, 5, 4, 7, 1};
        System.out.println("买卖股票的最好时机(一)最大利润：" + maxProfit(prices));
    }
}
