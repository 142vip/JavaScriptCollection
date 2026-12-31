#include <stdio.h>

/**
 * 买卖股票的最好时机(三)
 * 思路：最多两次交易，分别从左到右求前 i 天的最大利润 left[i]，从右到左求后 i 天的最大利润 right[i]，枚举分割点取两者之和的最大值
 * 时间复杂度 O(n)，空间复杂度 O(n)
 */

#define MAX_LENGTH 100

/**
 * 最多两次交易的最大利润
 */
static int maxProfitIII(const int *prices, int length) {
    if (length == 0)
        return 0;
    int left[MAX_LENGTH] = {0};
    int right[MAX_LENGTH] = {0};
    int minPrice = prices[0];
    for (int i = 1; i < length; i++) {
        if (prices[i] < minPrice)
            minPrice = prices[i];
        int profit = prices[i] - minPrice;
        left[i] = left[i - 1] > profit ? left[i - 1] : profit;
    }
    int maxPrice = prices[length - 1];
    for (int i = length - 2; i >= 0; i--) {
        if (prices[i] > maxPrice)
            maxPrice = prices[i];
        int profit = maxPrice - prices[i];
        right[i] = right[i + 1] > profit ? right[i + 1] : profit;
    }
    int max = 0;
    for (int i = 0; i < length; i++) {
        if (left[i] + right[i] > max)
            max = left[i] + right[i];
    }
    return max;
}

int main(void) {
    int prices[] = {8, 9, 2, 5, 4, 7, 1};
    int length = (int)(sizeof(prices) / sizeof(prices[0]));
    printf("买卖股票的最好时机(三)最大利润：%d\n", maxProfitIII(prices, length));
    return 0;
}
