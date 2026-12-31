#include <stdio.h>
#include <stdbool.h>
#include <string.h>

/**
 * 验证 IP 地址
 * 思路：按分隔符分别校验，包含 . 时按 IPv4 校验 4 段十进制数，包含 : 时按 IPv6 校验 8 段十六进制数
 * 时间复杂度 O(n)，空间复杂度 O(1)
 */

/**
 * 校验 IPv4 地址
 */
static bool isValidIPv4(const char *ip) {
    int length = (int)strlen(ip);
    int segments = 0;
    int start = 0;
    for (int i = 0; i <= length; i++) {
        if (i == length || ip[i] == '.') {
            int segmentLength = i - start;
            if (segmentLength == 0 || segmentLength > 3)
                return false;
            if (segmentLength > 1 && ip[start] == '0')
                return false;
            int value = 0;
            for (int k = start; k < i; k++) {
                if (ip[k] < '0' || ip[k] > '9')
                    return false;
                value = value * 10 + (ip[k] - '0');
            }
            if (value > 255)
                return false;
            segments++;
            start = i + 1;
        }
    }
    return segments == 4;
}

/**
 * 校验 IPv6 地址
 */
static bool isValidIPv6(const char *ip) {
    int length = (int)strlen(ip);
    int segments = 0;
    int start = 0;
    for (int i = 0; i <= length; i++) {
        if (i == length || ip[i] == ':') {
            int segmentLength = i - start;
            if (segmentLength == 0 || segmentLength > 4)
                return false;
            for (int k = start; k < i; k++) {
                char c = ip[k];
                bool isDigit = c >= '0' && c <= '9';
                bool isLower = c >= 'a' && c <= 'f';
                bool isUpper = c >= 'A' && c <= 'F';
                if (!isDigit && !isLower && !isUpper)
                    return false;
            }
            segments++;
            start = i + 1;
        }
    }
    return segments == 8;
}

/**
 * 验证 IP 地址，返回 IPv4、IPv6 或 Neither
 */
static const char *isValidIP(const char *ip) {
    if (strchr(ip, '.') != NULL)
        return isValidIPv4(ip) ? "IPv4" : "Neither";
    if (strchr(ip, ':') != NULL)
        return isValidIPv6(ip) ? "IPv6" : "Neither";
    return "Neither";
}

int main(void) {
    printf("字符串 202.205.10.1 的 IP 类型：%s\n", isValidIP("202.205.10.1"));
    printf("字符串 2001:db8:85a3:0:0:8A2E:370:7334 的 IP 类型：%s\n", isValidIP("2001:db8:85a3:0:0:8A2E:370:7334"));
    printf("字符串 256.256.256.256 的 IP 类型：%s\n", isValidIP("256.256.256.256"));
    return 0;
}
