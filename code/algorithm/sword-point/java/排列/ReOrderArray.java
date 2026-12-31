import java.util.Arrays;

/**
 * 调整数组顺序使奇数位于偶数前面
 * 思路：先按原顺序收集所有奇数，再按原顺序收集所有偶数，天然保持相对位置不变
 * 时间复杂度 O(n)，空间复杂度 O(n)
 */
public class ReOrderArray {
    /**
     * 调整数组顺序，奇数在前、偶数在后，保持相对顺序不变
     */
    public static int[] reOrderArray(int[] array) {
        int[] result = new int[array.length];
        int index = 0;
        // 先放奇数
        for (int value : array) {
            if (value % 2 != 0) {
                result[index++] = value;
            }
        }
        // 再放偶数
        for (int value : array) {
            if (value % 2 == 0) {
                result[index++] = value;
            }
        }
        return result;
    }

    public static void main(String[] args) {
        int[] array = {1, 2, 3, 4};
        System.out.println("调整后的数组：" + Arrays.toString(reOrderArray(array)));
    }
}
