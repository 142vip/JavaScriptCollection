/**
 * 二维数组中的查找
 * 思路：从右上角开始，当前值大于 target 时左移一列，小于 target 时下移一行
 * 时间复杂度 O(m + n)，空间复杂度 O(1)
 */
public class Find {
    /**
     * 在行列都有序的二维数组中查找 target
     */
    public static boolean find(int target, int[][] array) {
        if (array == null || array.length == 0 || array[0].length == 0) {
            return false;
        }
        // 从右上角开始，向左变小，向下变大
        int row = 0;
        int col = array[0].length - 1;
        while (row < array.length && col >= 0) {
            int current = array[row][col];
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
        int[][] matrix = {
            {1, 2, 8, 9},
            {2, 4, 9, 12},
            {4, 7, 10, 13},
            {6, 8, 11, 15},
        };
        System.out.println("查找 7 的结果：" + find(7, matrix));
        System.out.println("查找 3 的结果：" + find(3, matrix));
    }
}
