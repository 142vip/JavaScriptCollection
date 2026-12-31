/**
 * 寻找峰值
 * 思路：二分查找，比较中点与中点的下一个元素，如果处于上升趋势则峰值在右半区间，否则在左半区间
 * 时间复杂度 O(log n)，空间复杂度 O(1)
 */
public class FindPeak {
    /**
     * 查找数组中的峰值元素下标
     */
    public static int findPeak(int[] nums) {
        int left = 0;
        int right = nums.length - 1;
        while (left < right) {
            int mid = left + (right - left) / 2;
            // mid 右边在上升，峰值一定在右半区间
            if (nums[mid] < nums[mid + 1]) {
                left = mid + 1;
            } else {
                right = mid;
            }
        }
        return left;
    }

    public static void main(String[] args) {
        System.out.println("数组 [1, 2, 3, 1] 的峰值下标：" + findPeak(new int[] {1, 2, 3, 1}));
        System.out.println("数组 [1, 2, 1, 3, 5, 6, 4] 的峰值下标：" + findPeak(new int[] {1, 2, 1, 3, 5, 6, 4}));
    }
}
