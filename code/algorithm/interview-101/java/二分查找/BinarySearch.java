/**
 * 二分查找-I
 * 思路：维护左右边界，每次取中点与目标值比较，相等返回下标，否则缩小一半搜索区间
 * 时间复杂度 O(log n)，空间复杂度 O(1)
 */
public class BinarySearch {
    /**
     * 在升序数组中查找目标值，不存在返回 -1
     */
    public static int binarySearch(int[] nums, int target) {
        int left = 0;
        int right = nums.length - 1;
        while (left <= right) {
            int mid = left + (right - left) / 2;
            if (nums[mid] == target) {
                return mid;
            }
            if (nums[mid] < target) {
                left = mid + 1;
            } else {
                right = mid - 1;
            }
        }
        return -1;
    }

    public static void main(String[] args) {
        // 在 [-1, 0, 3, 5, 9, 12] 中查找 9 与 2
        int[] nums = {-1, 0, 3, 5, 9, 12};
        System.out.println("目标值 9 的下标：" + binarySearch(nums, 9));
        System.out.println("目标值 2 的下标：" + binarySearch(nums, 2));
    }
}
