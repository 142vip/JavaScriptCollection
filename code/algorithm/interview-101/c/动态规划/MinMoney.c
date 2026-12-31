#include <stdio.h>

/**
 * 兑换零钱(一)
 * 思路：dp[i] 表示凑出金额 i 所需的最少硬币数，枚举每种硬币由 dp[i - coin] 转移得到
 * 时间复杂度 O(aim * n)，空间复杂度 O(aim)
 */

#define MAX_AIM 100
#define INF 1000000

/**
 * 凑出目标金额所需的最少硬币数
 */
static int minMoney(const int *arr, int arrSize, int aim) {
    int dp[MAX_AIM];
    dp[0] = 0;
    for (int i = 1; i <= aim; i++)
        dp[i] = INF;
    for (int i = 1; i <= aim; i++) {
        for (int j = 0; j < arrSize; j++) {
            int coin = arr[j];
            if (coin <= i && dp[i - coin] + 1 < dp[i])
                dp[i] = dp[i - coin] + 1;
        }
    }
    return dp[aim] == INF ? -1 : dp[aim];
}

int main(void) {
    int coins1[] = {1, 2, 5};
    int coins2[] = {5, 20};
    printf("兑换 11 元所需的最少硬币数：%d\n", minMoney(coins1, 3, 11));
    printf("兑换 3 元所需的最少硬币数：%d\n", minMoney(coins2, 2, 3));
    return 0;
}
