/**
 * 最长回文子串的长度
 * 思路：枚举每个字符与字符间隙作为回文中心向两侧扩展，记录最长回文长度
 * 时间复杂度 O(n^2)，空间复杂度 O(1)
 */
public class GetLongestPalindrome {
    /**
     * 从中心向两侧扩展，返回回文长度
     */
    private static int expand(String s, int left, int right) {
        while (left >= 0 && right < s.length() && s.charAt(left) == s.charAt(right)) {
            left--;
            right++;
        }
        return right - left - 1;
    }

    /**
     * 最长回文子串的长度
     */
    public static int getLongestPalindrome(String s) {
        int maxLength = 0;
        for (int i = 0; i < s.length(); i++) {
            maxLength = Math.max(maxLength, Math.max(expand(s, i, i), expand(s, i, i + 1)));
        }
        return maxLength;
    }

    public static void main(String[] args) {
        System.out.println("字符串 babad 的最长回文子串长度：" + getLongestPalindrome("babad"));
    }
}
