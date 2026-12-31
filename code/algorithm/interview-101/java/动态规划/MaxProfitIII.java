/**
 * 买卖股票的最好时机(三)
 * 思路：最多两次交易，分别从左到右求前 i 天的最大利润 left[i]，从右到左求后 i 天的最大利润 right[i]，枚举分割点取两者之和的最大值
 * 时间复杂度 O(n)，空间复杂度 O(n)
 */
public class MaxProfitIII {
    /**
     * 最多两次交易的最大利润
     */
    public static int maxProfitIII(int[] prices) {
        int length = prices.length;
        if (length == 0) {
            return 0;
        }
        int[] left = new int[length];
        int minPrice = prices[0];
        for (int i = 1; i < length; i++) {
            minPrice = Math.min(minPrice, prices[i]);
            left[i] = Math.max(left[i - 1], prices[i] - minPrice);
        }
        int[] right = new int[length];
        int maxPrice = prices[length - 1];
        for (int i = length - 2; i >= 0; i--) {
            maxPrice = Math.max(maxPrice, prices[i]);
            right[i] = Math.max(right[i + 1], maxPrice - prices[i]);
        }
        int max = 0;
        for (int i = 0; i < length; i++) {
            max = Math.max(max, left[i] + right[i]);
        }
        return max;
    }

    public static void main(String[] args) {
        int[] prices = {8, 9, 2, 5, 4, 7, 1};
        System.out.println("买卖股票的最好时机(三)最大利润：" + maxProfitIII(prices));
    }
}
