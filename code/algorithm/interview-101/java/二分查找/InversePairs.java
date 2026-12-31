/**
 * 数组中的逆序对
 * 思路：归并排序过程中统计逆序对，右侧元素出列时，左侧剩余元素都与它构成逆序对
 * 时间复杂度 O(n log n)，空间复杂度 O(n)
 */
public class InversePairs {
    private static final int MOD = 1000000007;

    /**
     * 归并排序并统计逆序对
     */
    private static long mergeSort(int[] nums, int[] temp, int left, int right) {
        if (left >= right) {
            return 0;
        }

        int mid = left + (right - left) / 2;
        long count = mergeSort(nums, temp, left, mid) + mergeSort(nums, temp, mid + 1, right);

        int i = left;
        int j = mid + 1;
        int k = left;
        while (i <= mid && j <= right) {
            if (nums[i] <= nums[j]) {
                temp[k++] = nums[i++];
            } else {
                // nums[j] 小于左半区间剩下的 i..mid，这些元素都与 nums[j] 构成逆序对
                temp[k++] = nums[j++];
                count += mid - i + 1;
            }
        }
        while (i <= mid) {
            temp[k++] = nums[i++];
        }
        while (j <= right) {
            temp[k++] = nums[j++];
        }
        for (int index = left; index <= right; index++) {
            nums[index] = temp[index];
        }

        return count;
    }

    /**
     * 统计数组中的逆序对数量，结果对 1000000007 取模
     */
    public static int inversePairs(int[] nums) {
        if (nums.length <= 1) {
            return 0;
        }
        int[] temp = new int[nums.length];
        return (int) (mergeSort(nums, temp, 0, nums.length - 1) % MOD);
    }

    public static void main(String[] args) {
        System.out.println("数组 [1, 2, 3, 4, 0] 的逆序对数量：" + inversePairs(new int[] {1, 2, 3, 4, 0}));
        System.out.println("数组 [7, 5, 6, 4] 的逆序对数量：" + inversePairs(new int[] {7, 5, 6, 4}));
    }
}
