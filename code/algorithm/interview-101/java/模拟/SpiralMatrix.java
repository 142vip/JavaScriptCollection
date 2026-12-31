import java.util.ArrayList;
import java.util.List;

/**
 * 螺旋矩阵
 * 思路：按层模拟，用上下左右四个边界控制遍历方向，每遍历完一条边就收缩对应边界
 * 时间复杂度 O(mn)，空间复杂度 O(mn)
 */
public class SpiralMatrix {
    /**
     * 按螺旋顺序遍历矩阵
     */
    public static List<Integer> spiralMatrix(int[][] matrix) {
        List<Integer> result = new ArrayList<>();
        if (matrix.length == 0 || matrix[0].length == 0) {
            return result;
        }
        int top = 0;
        int bottom = matrix.length - 1;
        int left = 0;
        int right = matrix[0].length - 1;
        while (top <= bottom && left <= right) {
            for (int i = left; i <= right; i++) {
                result.add(matrix[top][i]);
            }
            top++;
            for (int i = top; i <= bottom; i++) {
                result.add(matrix[i][right]);
            }
            right--;
            if (top <= bottom) {
                for (int i = right; i >= left; i--) {
                    result.add(matrix[bottom][i]);
                }
                bottom--;
            }
            if (left <= right) {
                for (int i = bottom; i >= top; i--) {
                    result.add(matrix[i][left]);
                }
                left++;
            }
        }
        return result;
    }

    public static void main(String[] args) {
        int[][] matrix1 = {{1, 2, 3}, {4, 5, 6}, {7, 8, 9}};
        System.out.println("矩阵 [[1, 2, 3], [4, 5, 6], [7, 8, 9]] 的螺旋遍历结果：" + spiralMatrix(matrix1));
        int[][] matrix2 = {{1, 2, 3, 4}, {5, 6, 7, 8}, {9, 10, 11, 12}};
        System.out.println("矩阵 [[1, 2, 3, 4], [5, 6, 7, 8], [9, 10, 11, 12]] 的螺旋遍历结果：" + spiralMatrix(matrix2));
    }
}
