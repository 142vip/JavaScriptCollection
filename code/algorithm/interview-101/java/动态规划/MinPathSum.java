/**
 * 矩阵的最小路径和
 * 思路：dp[i][j] 表示到达 (i, j) 的最小路径和，由上方和左方较小者加上当前格子的值转移得到
 * 时间复杂度 O(m * n)，空间复杂度 O(m * n)
 */
public class MinPathSum {
    /**
     * 从左上角到右下角的最小路径和
     */
    public static int minPathSum(int[][] matrix) {
        int rows = matrix.length;
        int cols = matrix[0].length;
        int[][] dp = new int[rows][cols];
        dp[0][0] = matrix[0][0];
        for (int i = 1; i < rows; i++) {
            dp[i][0] = dp[i - 1][0] + matrix[i][0];
        }
        for (int j = 1; j < cols; j++) {
            dp[0][j] = dp[0][j - 1] + matrix[0][j];
        }
        for (int i = 1; i < rows; i++) {
            for (int j = 1; j < cols; j++) {
                dp[i][j] = Math.min(dp[i - 1][j], dp[i][j - 1]) + matrix[i][j];
            }
        }
        return dp[rows - 1][cols - 1];
    }

    public static void main(String[] args) {
        int[][] matrix = {
                {1, 3, 1},
                {1, 5, 1},
                {4, 2, 1},
        };
        System.out.println("矩阵的最小路径和：" + minPathSum(matrix));
    }
}
