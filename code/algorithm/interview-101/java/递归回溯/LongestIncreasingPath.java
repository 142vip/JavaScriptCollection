/**
 * 矩阵最长递增路径
 * 思路：DFS + 记忆化搜索，memo 缓存从每个格子出发的最长递增路径长度，只向值更大的相邻格子扩展
 * 时间复杂度 O(nm)，空间复杂度 O(nm)
 */
public class LongestIncreasingPath {
    private static final int[][] DIRECTIONS = {{1, 0}, {-1, 0}, {0, 1}, {0, -1}};

    /**
     * 求矩阵中最长递增路径的长度
     */
    public static int longestIncreasingPath(int[][] matrix) {
        if (matrix.length == 0 || matrix[0].length == 0) {
            return 0;
        }
        int rows = matrix.length;
        int cols = matrix[0].length;
        int[][] memo = new int[rows][cols];
        int result = 0;
        for (int row = 0; row < rows; row++) {
            for (int col = 0; col < cols; col++) {
                result = Math.max(result, dfs(matrix, memo, row, col, rows, cols));
            }
        }
        return result;
    }

    /**
     * 计算从 (row, col) 出发的最长递增路径长度
     */
    private static int dfs(int[][] matrix, int[][] memo, int row, int col, int rows, int cols) {
        if (memo[row][col] != 0) {
            return memo[row][col];
        }
        int max = 1;
        for (int[] direction : DIRECTIONS) {
            int nextRow = row + direction[0];
            int nextCol = col + direction[1];
            if (nextRow >= 0 && nextRow < rows && nextCol >= 0 && nextCol < cols
                && matrix[nextRow][nextCol] > matrix[row][col]) {
                max = Math.max(max, dfs(matrix, memo, nextRow, nextCol, rows, cols) + 1);
            }
        }
        memo[row][col] = max;
        return max;
    }

    public static void main(String[] args) {
        int[][] matrix1 = {{1, 2}, {4, 3}};
        System.out.println("矩阵 [[1, 2], [4, 3]] 的最长递增路径长度：" + longestIncreasingPath(matrix1));
        int[][] matrix2 = {{1, 2, 3}, {4, 5, 6}, {7, 8, 9}};
        System.out.println("矩阵 [[1, 2, 3], [4, 5, 6], [7, 8, 9]] 的最长递增路径长度：" + longestIncreasingPath(matrix2));
    }
}
