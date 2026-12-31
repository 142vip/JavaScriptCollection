/**
 * 岛屿数量
 * 思路：遍历网格，每遇到一个 '1' 就计数加一，并用 DFS 把与它相连的所有 '1' 改成 '0' 避免重复计数
 * 时间复杂度 O(mn)，空间复杂度 O(mn)
 */
public class NumIslands {
    private static final int[][] DIRECTIONS = {{1, 0}, {-1, 0}, {0, 1}, {0, -1}};

    /**
     * 求网格中岛屿的数量
     */
    public static int numIslands(char[][] grid) {
        if (grid.length == 0) {
            return 0;
        }
        int rows = grid.length;
        int cols = grid[0].length;
        int count = 0;
        for (int row = 0; row < rows; row++) {
            for (int col = 0; col < cols; col++) {
                if (grid[row][col] == '1') {
                    count++;
                    dfs(grid, row, col, rows, cols);
                }
            }
        }
        return count;
    }

    /**
     * 从 (row, col) 出发淹没当前岛屿
     */
    private static void dfs(char[][] grid, int row, int col, int rows, int cols) {
        if (row < 0 || row >= rows || col < 0 || col >= cols || grid[row][col] != '1') {
            return;
        }
        grid[row][col] = '0';
        for (int[] direction : DIRECTIONS) {
            dfs(grid, row + direction[0], col + direction[1], rows, cols);
        }
    }

    public static void main(String[] args) {
        char[][] grid1 = {
            {'1', '1', '0', '0', '0'},
            {'1', '1', '0', '0', '0'},
            {'0', '0', '1', '0', '0'},
            {'0', '0', '0', '1', '1'},
        };
        System.out.println("网格 1 中岛屿的数量：" + numIslands(grid1));
        char[][] grid2 = {
            {'1', '0', '1', '0', '1'},
            {'1', '0', '0', '0', '1'},
        };
        System.out.println("网格 2 中岛屿的数量：" + numIslands(grid2));
    }
}
