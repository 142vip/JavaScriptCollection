/**
 * 数组中的逆序对
 * 思路：在归并排序的合并过程中统计逆序对，右半部分元素出列时，左半部分剩余元素都比它大
 * 时间复杂度 O(n log n)，空间复杂度 O(n)
 */
public class InversePairs {
    private static final int MOD = 1000000007;

    /**
     * 统计数组中的逆序对个数，对 1000000007 取模
     */
    public static int inversePairs(int[] nums) {
        int[] buffer = new int[nums.length];
        long[] count = {0};
        mergeSort(nums, buffer, 0, nums.length - 1, count);
        return (int) count[0];
    }

    /**
     * 对 nums[left..right] 归并排序并把逆序对数量累加到 count
     */
    private static void mergeSort(int[] nums, int[] buffer, int left, int right, long[] count) {
        if (left >= right) {
            return;
        }
        int mid = left + (right - left) / 2;
        mergeSort(nums, buffer, left, mid, count);
        mergeSort(nums, buffer, mid + 1, right, count);

        int i = left;
        int j = mid + 1;
        int k = left;
        while (i <= mid && j <= right) {
            if (nums[i] <= nums[j]) {
                buffer[k++] = nums[i++];
            } else {
                // 右半部分出列时，左半部分剩余元素都比它大
                count[0] = (count[0] + mid - i + 1) % MOD;
                buffer[k++] = nums[j++];
            }
        }
        while (i <= mid) {
            buffer[k++] = nums[i++];
        }
        while (j <= right) {
            buffer[k++] = nums[j++];
        }
        // 写回原数组，供上层合并使用
        for (int t = left; t <= right; t++) {
            nums[t] = buffer[t];
        }
    }

    public static void main(String[] args) {
        int[] nums = {1, 2, 3, 4, 5, 6, 7, 0};
        System.out.println("逆序对个数：" + inversePairs(nums));
    }
}
