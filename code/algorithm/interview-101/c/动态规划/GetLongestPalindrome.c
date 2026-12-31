#include <stdio.h>
#include <string.h>

/**
 * 最长回文子串的长度
 * 思路：枚举每个字符与字符间隙作为回文中心向两侧扩展，记录最长回文长度
 * 时间复杂度 O(n^2)，空间复杂度 O(1)
 */

/**
 * 从中心向两侧扩展，返回回文长度
 */
static int expand(const char *s, int length, int left, int right) {
    while (left >= 0 && right < length && s[left] == s[right]) {
        left--;
        right++;
    }
    return right - left - 1;
}

/**
 * 最长回文子串的长度
 */
static int getLongestPalindrome(const char *s) {
    int length = (int)strlen(s);
    int maxLength = 0;
    for (int i = 0; i < length; i++) {
        int odd = expand(s, length, i, i);
        int even = expand(s, length, i, i + 1);
        if (odd > maxLength)
            maxLength = odd;
        if (even > maxLength)
            maxLength = even;
    }
    return maxLength;
}

int main(void) {
    printf("字符串 babad 的最长回文子串长度：%d\n", getLongestPalindrome("babad"));
    return 0;
}
