/**
 * N 皇后问题
 * 思路：按行放置皇后，用三个布尔数组记录已占用的列和两条对角线，逐行回溯枚举每一列
 * 时间复杂度 O(n!)，空间复杂度 O(n)
 */
public class SolveNQueens {
    /**
     * 求 n 皇后问题的方案数
     */
    public static int solveNQueens(int n) {
        boolean[] cols = new boolean[n];
        boolean[] diagonals = new boolean[2 * n - 1];
        boolean[] antiDiagonals = new boolean[2 * n - 1];
        return backtrack(n, 0, cols, diagonals, antiDiagonals);
    }

    /**
     * 在第 row 行尝试放置皇后
     */
    private static int backtrack(int n, int row, boolean[] cols, boolean[] diagonals, boolean[] antiDiagonals) {
        if (row == n) {
            return 1;
        }
        int count = 0;
        for (int col = 0; col < n; col++) {
            int diagonal = row - col + n - 1;
            int antiDiagonal = row + col;
            if (cols[col] || diagonals[diagonal] || antiDiagonals[antiDiagonal]) {
                continue;
            }
            cols[col] = true;
            diagonals[diagonal] = true;
            antiDiagonals[antiDiagonal] = true;
            count += backtrack(n, row + 1, cols, diagonals, antiDiagonals);
            cols[col] = false;
            diagonals[diagonal] = false;
            antiDiagonals[antiDiagonal] = false;
        }
        return count;
    }

    public static void main(String[] args) {
        System.out.println("4 皇后问题的方案数：" + solveNQueens(4));
        System.out.println("1 皇后问题的方案数：" + solveNQueens(1));
    }
}
