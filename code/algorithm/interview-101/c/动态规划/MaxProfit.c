#include <stdio.h>

/**
 * 买卖股票的最好时机(一)
 * 思路：一次遍历，维护当前最小价格，用当前价格减去最小价格更新最大利润
 * 时间复杂度 O(n)，空间复杂度 O(1)
 */

/**
 * 最多一次交易的最大利润
 */
static int maxProfit(const int *prices, int length) {
    if (length == 0)
        return 0;
    int minPrice = prices[0];
    int max = 0;
    for (int i = 1; i < length; i++) {
        if (prices[i] - minPrice > max)
            max = prices[i] - minPrice;
        if (prices[i] < minPrice)
            minPrice = prices[i];
    }
    return max;
}

int main(void) {
    int prices[] = {8, 9, 2, 5, 4, 7, 1};
    int length = (int)(sizeof(prices) / sizeof(prices[0]));
    printf("买卖股票的最好时机(一)最大利润：%d\n", maxProfit(prices, length));
    return 0;
}
