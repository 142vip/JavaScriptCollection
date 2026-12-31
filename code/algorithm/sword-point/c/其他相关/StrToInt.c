#include <stdio.h>

/**
 * 把字符串转换成整数
 * 思路：跳过前导空格和符号位后逐字符解析，遇到非法字符停止，累加过程中判断 32 位溢出
 * 时间复杂度 O(n)，空间复杂度 O(1)
 */

/**
 * 把字符串转换成整数
 */
static int strToInt(const char *s) {
    const long long INT_MAX_VALUE = 2147483647LL;
    const long long INT_MIN_VALUE = -2147483648LL;
    int index = 0;
    int sign = 1;
    long long result = 0;

    // 跳过前导空格
    while (s[index] == ' ') {
        index++;
    }
    // 处理符号位
    if (s[index] == '+' || s[index] == '-') {
        sign = s[index] == '-' ? -1 : 1;
        index++;
    }
    while (s[index] != '\0') {
        // 非数字字符停止解析
        if (s[index] < '0' || s[index] > '9') {
            break;
        }
        result = result * 10 + (s[index] - '0');
        // 及时处理溢出
        if (sign == 1 && result > INT_MAX_VALUE) {
            return (int)INT_MAX_VALUE;
        }
        if (sign == -1 && -result < INT_MIN_VALUE) {
            return (int)INT_MIN_VALUE;
        }
        index++;
    }
    return (int)(sign * result);
}

int main(void) {
    printf("\"1a33\" 转换结果：%d\n", strToInt("1a33"));
    printf("\"+2147483647\" 转换结果：%d\n", strToInt("+2147483647"));
    return 0;
}
