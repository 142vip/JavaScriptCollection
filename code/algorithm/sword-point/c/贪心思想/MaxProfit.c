#include <stdio.h>

/**
 * 股票的最大利润
 * 思路：一次遍历维护历史最低价，用当天价格减去最低价不断更新最大利润
 * 时间复杂度 O(n)，空间复杂度 O(1)
 */

/**
 * 买卖股票一次能获得的最大利润，无法获利时返回 0
 */
static int maxProfit(const int prices[], int n) {
    int minPrice = prices[0];
    int best = 0;
    for (int i = 0; i < n; i++) {
        if (prices[i] < minPrice) {
            // 当前价格更低，更新买入价
            minPrice = prices[i];
        } else if (prices[i] - minPrice > best) {
            // 当前价格更高，尝试卖出
            best = prices[i] - minPrice;
        }
    }
    return best;
}

int main(void) {
    const int prices[] = {8, 9, 2, 5, 4, 7, 1};
    printf("最大利润：%d\n", maxProfit(prices, 7));
    return 0;
}
