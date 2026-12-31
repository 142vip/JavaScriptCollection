import java.util.Arrays;

/**
 * 和为 S 的两个数字
 * 思路：升序数组上用左右指针向中间夹逼，命中即返回，天然是乘积最小的一组
 * 时间复杂度 O(n)，空间复杂度 O(1)
 */
public class FindNumbersWithSum {
    /**
     * 在升序数组中找出和为 sum 的两个数（乘积最小的一组）
     */
    public static int[] findNumbersWithSum(int[] array, int sum) {
        int left = 0;
        int right = array.length - 1;
        while (left < right) {
            int current = array[left] + array[right];
            if (current == sum) {
                return new int[]{array[left], array[right]};
            }
            if (current < sum) {
                left++;
            } else {
                right--;
            }
        }
        return new int[0];
    }

    public static void main(String[] args) {
        int[] array = {1, 2, 4, 7, 11, 15};
        System.out.println("和为 15 的两个数字：" + Arrays.toString(findNumbersWithSum(array, 15)));
        System.out.println("不存在时的结果：" + Arrays.toString(findNumbersWithSum(array, 100)));
    }
}
