/**
 * 旋转数组的最小数字
 * 思路：二分比较中间元素与最右元素，决定最小值在左半段还是右半段，相等时右边界收缩一位
 * 时间复杂度 O(log n)，空间复杂度 O(1)
 */
public class MinNumberInRotateArray {
    /**
     * 求旋转数组的最小值
     */
    public static int minNumberInRotateArray(int[] rotateArray) {
        int left = 0;
        int right = rotateArray.length - 1;
        while (left < right) {
            int mid = left + (right - left) / 2;
            if (rotateArray[mid] > rotateArray[right]) {
                // 最小值在右半段
                left = mid + 1;
            } else if (rotateArray[mid] < rotateArray[right]) {
                // 最小值在左半段
                right = mid;
            } else {
                // 相等时无法判断，只能缩小右边界
                right--;
            }
        }
        return rotateArray[left];
    }

    public static void main(String[] args) {
        System.out.println("旋转数组的最小值：" + minNumberInRotateArray(new int[]{3, 4, 5, 1, 2}));
    }
}
