/**
 * 最长公共子串
 * 思路：dp[i][j] 表示以 str1 第 i 个字符和 str2 第 j 个字符结尾的最长公共子串长度，字符相同时由左上方加一得到并记录最大值与结束位置
 * 时间复杂度 O(m * n)，空间复杂度 O(m * n)
 */
public class LongestCommonSubstring {
    /**
     * 最长公共子串
     */
    public static String longestCommonSubstring(String str1, String str2) {
        int m = str1.length();
        int n = str2.length();
        int[][] dp = new int[m + 1][n + 1];
        int maxLength = 0;
        int endIndex = 0;
        for (int i = 1; i <= m; i++) {
            for (int j = 1; j <= n; j++) {
                if (str1.charAt(i - 1) == str2.charAt(j - 1)) {
                    dp[i][j] = dp[i - 1][j - 1] + 1;
                    if (dp[i][j] > maxLength) {
                        maxLength = dp[i][j];
                        endIndex = i;
                    }
                }
            }
        }
        if (maxLength == 0) {
            return "-1";
        }
        return str1.substring(endIndex - maxLength, endIndex);
    }

    public static void main(String[] args) {
        System.out.println("最长公共子串：" + longestCommonSubstring("abcde", "bcd"));
        System.out.println("最长公共子串（无公共部分）：" + longestCommonSubstring("abc", "xyz"));
    }
}
