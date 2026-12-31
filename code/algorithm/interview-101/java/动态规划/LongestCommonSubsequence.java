/**
 * 最长公共子序列
 * 思路：dp[i][j] 表示 s1 前 i 个字符与 s2 前 j 个字符的最长公共子序列长度，填表后从右下角回溯出具体子序列
 * 时间复杂度 O(m * n)，空间复杂度 O(m * n)
 */
public class LongestCommonSubsequence {
    /**
     * 最长公共子序列
     */
    public static String longestCommonSubsequence(String s1, String s2) {
        int m = s1.length();
        int n = s2.length();
        int[][] dp = new int[m + 1][n + 1];
        for (int i = 1; i <= m; i++) {
            for (int j = 1; j <= n; j++) {
                if (s1.charAt(i - 1) == s2.charAt(j - 1)) {
                    dp[i][j] = dp[i - 1][j - 1] + 1;
                }
                else {
                    dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1]);
                }
            }
        }
        if (dp[m][n] == 0) {
            return "-1";
        }
        int i = m;
        int j = n;
        StringBuilder chars = new StringBuilder();
        while (i > 0 && j > 0) {
            if (s1.charAt(i - 1) == s2.charAt(j - 1)) {
                chars.append(s1.charAt(i - 1));
                i -= 1;
                j -= 1;
            }
            else if (dp[i - 1][j] >= dp[i][j - 1]) {
                i -= 1;
            }
            else {
                j -= 1;
            }
        }
        return chars.reverse().toString();
    }

    public static void main(String[] args) {
        System.out.println("最长公共子序列：" + longestCommonSubsequence("abcde", "ace"));
        System.out.println("最长公共子序列（无公共部分）：" + longestCommonSubsequence("abc", "def"));
    }
}
