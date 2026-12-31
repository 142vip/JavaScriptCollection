/**
 * 二维数组中的查找
 * 思路：从右上角出发，当前值大于目标值就左移一列，小于目标值就下移一行
 * 时间复杂度 O(m + n)，空间复杂度 O(1)
 */
public class FindInMatrix {
    /**
     * 在行列均递增的二维数组中查找目标值
     */
    public static boolean findInMatrix(int[][] matrix, int target) {
        if (matrix.length == 0 || matrix[0].length == 0) {
            return false;
        }

        // 从右上角出发：往下走变大，往左走变小
        int row = 0;
        int col = matrix[0].length - 1;
        while (row < matrix.length && col >= 0) {
            int current = matrix[row][col];
            if (current == target) {
                return true;
            }
            if (current > target) {
                col--;
            } else {
                row++;
            }
        }
        return false;
    }

    public static void main(String[] args) {
        // 行列均递增的二维数组
        int[][] matrix = {
            {1, 2, 8, 9},
            {2, 4, 9, 12},
            {4, 7, 10, 13},
            {6, 8, 11, 15}
        };
        System.out.println("目标值 7 是否存在：" + findInMatrix(matrix, 7));
        System.out.println("目标值 16 是否存在：" + findInMatrix(matrix, 16));
    }
}
