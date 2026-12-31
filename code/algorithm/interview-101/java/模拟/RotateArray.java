import java.util.Arrays;

/**
 * 旋转数组
 * 思路：三次反转法，先反转整个数组，再反转前 k 个元素，最后反转剩下的 n - k 个元素
 * 时间复杂度 O(n)，空间复杂度 O(1)（除返回数组外）
 */
public class RotateArray {
    /**
     * 反转数组指定区间
     */
    private static void reverseRange(int[] arr, int start, int end) {
        int left = start;
        int right = end;
        while (left < right) {
            int temp = arr[left];
            arr[left] = arr[right];
            arr[right] = temp;
            left++;
            right--;
        }
    }

    /**
     * 将数组循环向右移 k 位
     */
    public static int[] rotateArray(int[] nums, int k) {
        int n = nums.length;
        if (n == 0) {
            return new int[0];
        }
        int step = k % n;
        int[] result = Arrays.copyOf(nums, n);
        if (step == 0) {
            return result;
        }
        reverseRange(result, 0, n - 1);
        reverseRange(result, 0, step - 1);
        reverseRange(result, step, n - 1);
        return result;
    }

    public static void main(String[] args) {
        int[] nums = {1, 2, 3, 4, 5};
        System.out.println("数组 [1, 2, 3, 4, 5] 向右旋转 2 位的结果：" + Arrays.toString(rotateArray(nums, 2)));
        System.out.println("数组 [1, 2, 3, 4, 5] 向右旋转 7 位的结果：" + Arrays.toString(rotateArray(nums, 7)));
    }
}
