import java.util.HashSet;
import java.util.Set;

/**
 * 最长无重复子数组
 * 思路：滑动窗口维护一个不含重复元素的区间，右指针向右扩展并用集合记录窗口内元素，出现重复时左指针右移收缩窗口
 * 时间复杂度 O(n)，空间复杂度 O(n)
 */
public class MaxUniqueLength {
    /**
     * 最长无重复子数组的长度
     */
    public static int maxUniqueLength(int[] arr) {
        Set<Integer> window = new HashSet<>();
        int left = 0;
        int maxLength = 0;
        for (int right = 0; right < arr.length; right += 1) {
            while (window.contains(arr[right])) {
                window.remove(arr[left]);
                left += 1;
            }
            window.add(arr[right]);
            maxLength = Math.max(maxLength, right - left + 1);
        }
        return maxLength;
    }

    public static void main(String[] args) {
        int[] arr = {2, 3, 4, 5};
        System.out.println("最长无重复子数组长度：" + maxUniqueLength(arr));
    }
}
