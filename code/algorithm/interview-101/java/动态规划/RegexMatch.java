/**
 * 正则表达式匹配
 * 思路：dp[i][j] 表示 str 前 i 个字符与 pattern 前 j 个字符是否匹配，遇到 '*' 时按前一个字符匹配或跳过两种方式转移
 * 时间复杂度 O(m * n)，空间复杂度 O(m * n)
 */
public class RegexMatch {
    /**
     * 判断字符串是否匹配正则表达式
     */
    public static boolean regexMatch(String str, String pattern) {
        int m = str.length();
        int n = pattern.length();
        boolean[][] dp = new boolean[m + 1][n + 1];
        dp[0][0] = true;
        for (int j = 1; j <= n; j++) {
            if (pattern.charAt(j - 1) == '*' && j >= 2) {
                dp[0][j] = dp[0][j - 2];
            }
        }
        for (int i = 1; i <= m; i++) {
            for (int j = 1; j <= n; j++) {
                if (pattern.charAt(j - 1) == '*') {
                    if (str.charAt(i - 1) == pattern.charAt(j - 2) || pattern.charAt(j - 2) == '.') {
                        dp[i][j] = dp[i - 1][j] || dp[i][j - 2];
                    }
                    else {
                        dp[i][j] = dp[i][j - 2];
                    }
                }
                else if (pattern.charAt(j - 1) == '.' || pattern.charAt(j - 1) == str.charAt(i - 1)) {
                    dp[i][j] = dp[i - 1][j - 1];
                }
            }
        }
        return dp[m][n];
    }

    public static void main(String[] args) {
        System.out.println("字符串 aaa 是否匹配 a*a：" + regexMatch("aaa", "a*a"));
        System.out.println("字符串 ab 是否匹配 a*c：" + regexMatch("ab", "a*c"));
    }
}
