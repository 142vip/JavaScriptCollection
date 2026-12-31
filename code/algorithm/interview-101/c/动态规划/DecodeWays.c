#include <stdio.h>
#include <string.h>

/**
 * 把数字翻译成字符串
 * 思路：dp[i] 表示前 i 位数字的翻译方式数，第 i 位可单独翻译，也可与前一位组成 10~26 两位数字一起翻译
 * 时间复杂度 O(n)，空间复杂度 O(n)
 */

/**
 * 把数字翻译成字符串
 */
static int decodeWays(const char *nums) {
    int length = (int)strlen(nums);
    if (length == 0)
        return 0;
    int dp[100] = {0};
    dp[0] = 1;
    dp[1] = nums[0] == '0' ? 0 : 1;
    for (int i = 2; i <= length; i++) {
        int one = nums[i - 1] - '0';
        if (one >= 1 && one <= 9)
            dp[i] += dp[i - 1];
        int two = (nums[i - 2] - '0') * 10 + (nums[i - 1] - '0');
        if (two >= 10 && two <= 26)
            dp[i] += dp[i - 2];
    }
    return dp[length];
}

int main(void) {
    printf("数字字符串 226 的翻译方式数：%d\n", decodeWays("226"));
    printf("数字字符串 06 的翻译方式数：%d\n", decodeWays("06"));
    return 0;
}
