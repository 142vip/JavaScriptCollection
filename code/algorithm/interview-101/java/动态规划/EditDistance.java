/**
 * 编辑距离(一)
 * 思路：dp[i][j] 表示 str1 前 i 个字符变到 str2 前 j 个字符的最少操作数，字符相同时继承左上角，否则取增删改三种操作的最小值加一
 * 时间复杂度 O(m * n)，空间复杂度 O(m * n)
 */
public class EditDistance {
    /**
     * 编辑距离(一)
     */
    public static int editDistance(String str1, String str2) {
        int m = str1.length();
        int n = str2.length();
        int[][] dp = new int[m + 1][n + 1];
        for (int i = 0; i <= m; i++) {
            dp[i][0] = i;
        }
        for (int j = 0; j <= n; j++) {
            dp[0][j] = j;
        }
        for (int i = 1; i <= m; i++) {
            for (int j = 1; j <= n; j++) {
                if (str1.charAt(i - 1) == str2.charAt(j - 1)) {
                    dp[i][j] = dp[i - 1][j - 1];
                }
                else {
                    dp[i][j] = Math.min(dp[i - 1][j - 1], Math.min(dp[i - 1][j], dp[i][j - 1])) + 1;
                }
            }
        }
        return dp[m][n];
    }

    public static void main(String[] args) {
        System.out.println("字符串 abc 与 abd 的编辑距离：" + editDistance("abc", "abd"));
        System.out.println("字符串 horse 与 ros 的编辑距离：" + editDistance("horse", "ros"));
    }
}
