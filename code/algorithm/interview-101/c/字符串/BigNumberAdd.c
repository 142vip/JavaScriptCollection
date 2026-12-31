#include <stdio.h>
#include <string.h>

/**
 * 大数加法
 * 思路：从两个字符串的末尾逐位相加并处理进位，最后把结果反转
 * 时间复杂度 O(n)，空间复杂度 O(n)
 */

#define MAX_LENGTH 100

/**
 * 计算两个非负整数字符串的和，结果写入 result
 */
static void bigNumberAdd(const char *s, const char *t, char *result) {
    int i = (int)strlen(s) - 1;
    int j = (int)strlen(t) - 1;
    int carry = 0;
    char digits[MAX_LENGTH];
    int count = 0;
    while (i >= 0 || j >= 0 || carry > 0) {
        int digitS = i >= 0 ? s[i] - '0' : 0;
        int digitT = j >= 0 ? t[j] - '0' : 0;
        int sum = digitS + digitT + carry;
        digits[count++] = (char)('0' + sum % 10);
        carry = sum / 10;
        i--;
        j--;
    }
    if (count == 0)
        digits[count++] = '0';
    for (int k = 0; k < count; k++)
        result[k] = digits[count - 1 - k];
    result[count] = '\0';
}

int main(void) {
    char result[MAX_LENGTH];
    bigNumberAdd("1", "99", result);
    printf("字符串 1 与 99 相加的结果：%s\n", result);
    bigNumberAdd("0", "0", result);
    printf("字符串 0 与 0 相加的结果：%s\n", result);
    bigNumberAdd("99999999999999999999", "1", result);
    printf("字符串 99999999999999999999 与 1 相加的结果：%s\n", result);
    return 0;
}
