#include <stdio.h>

/**
 * 买卖股票的最好时机(二)
 * 思路：可以多次交易时，把所有相邻两天的正收益累加即可获得最大利润
 * 时间复杂度 O(n)，空间复杂度 O(1)
 */

/**
 * 最多多次交易的最大利润
 */
static int maxProfitII(const int *prices, int length) {
    int max = 0;
    for (int i = 1; i < length; i++) {
        if (prices[i] > prices[i - 1])
            max += prices[i] - prices[i - 1];
    }
    return max;
}

int main(void) {
    int prices[] = {8, 9, 2, 5, 4, 7, 1};
    int length = (int)(sizeof(prices) / sizeof(prices[0]));
    printf("买卖股票的最好时机(二)最大利润：%d\n", maxProfitII(prices, length));
    return 0;
}
