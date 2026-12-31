#include <stdio.h>

/**
 * 比较版本号
 * 思路：用两个指针逐段解析点号分隔的数字，逐段比较大小，缺失的段按 0 处理
 * 时间复杂度 O(n + m)，空间复杂度 O(1)
 */

/**
 * 比较两个版本号，version1 大于返回 1，小于返回 -1，相等返回 0
 */
static int compareVersion(const char *version1, const char *version2) {
    const char *p1 = version1;
    const char *p2 = version2;
    while (*p1 != '\0' || *p2 != '\0') {
        int num1 = 0;
        int num2 = 0;
        // 解析 version1 当前段的数字
        while (*p1 != '\0' && *p1 != '.') {
            num1 = num1 * 10 + (*p1 - '0');
            p1++;
        }
        // 解析 version2 当前段的数字
        while (*p2 != '\0' && *p2 != '.') {
            num2 = num2 * 10 + (*p2 - '0');
            p2++;
        }
        if (num1 > num2)
            return 1;
        if (num1 < num2)
            return -1;
        // 跳过当前段末尾的点号
        if (*p1 == '.')
            p1++;
        if (*p2 == '.')
            p2++;
    }
    return 0;
}

/**
 * 输出两个版本号的比较结果
 */
static void printCompare(const char *version1, const char *version2) {
    printf("比较 %s 与 %s：%d\n", version1, version2, compareVersion(version1, version2));
}

int main(void) {
    printCompare("1.02", "1.2");
    printCompare("1.2", "1.10");
    printCompare("2.1", "1.9");
    return 0;
}
