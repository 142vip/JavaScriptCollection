#include <stdio.h>
#include <stdbool.h>
#include <ctype.h>

/**
 * 判断是否为回文字符串
 * 思路：先过滤掉非字母数字字符并统一转为小写，再用左右双指针向中间比较
 * 时间复杂度 O(n)，空间复杂度 O(n)
 */

#define MAX_LENGTH 100

/**
 * 判断字符串是否为回文
 */
static bool isPalindrome(const char *s) {
    char filtered[MAX_LENGTH];
    int length = 0;
    for (int i = 0; s[i] != '\0'; i++) {
        if (isalnum((unsigned char)s[i]))
            filtered[length++] = (char)tolower((unsigned char)s[i]);
    }
    int left = 0;
    int right = length - 1;
    while (left < right) {
        if (filtered[left] != filtered[right])
            return false;
        left++;
        right--;
    }
    return true;
}

int main(void) {
    printf("字符串 %s 是否是回文字符串：%s\n", "A man, a plan, a canal: Panama",
           isPalindrome("A man, a plan, a canal: Panama") ? "true" : "false");
    printf("字符串 %s 是否是回文字符串：%s\n", "race a car",
           isPalindrome("race a car") ? "true" : "false");
    return 0;
}
