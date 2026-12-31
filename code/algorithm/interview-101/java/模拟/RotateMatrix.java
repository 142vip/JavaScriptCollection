import java.util.Arrays;

/**
 * 顺时针旋转矩阵
 * 思路：原矩阵 (i, j) 位置的元素顺时针旋转 90 度后落到新矩阵 (j, n - 1 - i) 位置，按映射直接写入新矩阵
 * 时间复杂度 O(n^2)，空间复杂度 O(n^2)
 */
public class RotateMatrix {
    /**
     * 将 n x n 矩阵顺时针旋转 90 度
     */
    public static int[][] rotateMatrix(int[][] mat) {
        int n = mat.length;
        int[][] result = new int[n][n];
        for (int i = 0; i < n; i++) {
            for (int j = 0; j < n; j++) {
                result[j][n - 1 - i] = mat[i][j];
            }
        }
        return result;
    }

    public static void main(String[] args) {
        int[][] mat = {{1, 2, 3}, {4, 5, 6}, {7, 8, 9}};
        System.out.println("矩阵 [[1, 2, 3], [4, 5, 6], [7, 8, 9]] 顺时针旋转 90 度后的结果：" + Arrays.deepToString(rotateMatrix(mat)));
    }
}
