/**
 * 股票的最大利润
 * 思路：一次遍历维护历史最低价，用当天价格减去最低价不断更新最大利润
 * 时间复杂度 O(n)，空间复杂度 O(1)
 */
public class MaxProfit {
    /**
     * 买卖股票一次能获得的最大利润，无法获利时返回 0
     */
    public static int maxProfit(int[] prices) {
        if (prices == null || prices.length == 0) {
            return 0;
        }
        int minPrice = prices[0];
        int best = 0;
        for (int price : prices) {
            if (price < minPrice) {
                // 当前价格更低，更新买入价
                minPrice = price;
            } else if (price - minPrice > best) {
                // 当前价格更高，尝试卖出
                best = price - minPrice;
            }
        }
        return best;
    }

    public static void main(String[] args) {
        int[] prices = {8, 9, 2, 5, 4, 7, 1};
        System.out.println("最大利润：" + maxProfit(prices));
    }
}
