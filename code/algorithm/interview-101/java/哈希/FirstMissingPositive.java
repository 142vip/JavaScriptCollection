import java.util.Arrays;

/**
 * 缺失的第一个正整数
 * 思路：原地哈希，把数值在 1 ~ n 范围内的数字交换到下标为数值减一的位置，再从头找到第一个不在对应位置的下标，其加一即为答案
 * 时间复杂度 O(n)，空间复杂度 O(1)
 */
public class FirstMissingPositive {
    /**
     * 找出数组中没有出现的最小正整数
     */
    public static int firstMissingPositive(int[] array) {
        int length = array.length;
        int[] nums = Arrays.copyOf(array, length);
        for (int i = 0; i < length; i++) {
            while (nums[i] > 0 && nums[i] <= length && nums[nums[i] - 1] != nums[i]) {
                int target = nums[i] - 1;
                int temp = nums[target];
                nums[target] = nums[i];
                nums[i] = temp;
            }
        }
        for (int i = 0; i < length; i++) {
            if (nums[i] != i + 1) {
                return i + 1;
            }
        }
        return length + 1;
    }

    public static void main(String[] args) {
        int[] first = {1, 0, 2};
        int[] second = {-2, 3, 1};
        System.out.println("数组 [1, 0, 2] 缺失的第一个正整数：" + firstMissingPositive(first));
        System.out.println("数组 [-2, 3, 1] 缺失的第一个正整数：" + firstMissingPositive(second));
    }
}
