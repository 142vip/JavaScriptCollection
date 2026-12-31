import java.util.ArrayDeque;
import java.util.Arrays;
import java.util.Deque;

/**
 * 滑动窗口的最大值
 * 思路：用单调递减队列保存下标，队头始终是窗口最大值，新元素入队前弹出比它小的队尾
 * 时间复杂度 O(n)，空间复杂度 O(size)
 */
public class MaxInWindows {
    /**
     * 求每个滑动窗口的最大值
     */
    public static int[] maxInWindows(int[] num, int size) {
        if (num == null || num.length == 0 || size <= 0 || size > num.length) {
            return new int[0];
        }
        int[] result = new int[num.length - size + 1];
        int count = 0;
        // 存下标的单调递减队列
        Deque<Integer> deque = new ArrayDeque<>();
        for (int i = 0; i < num.length; i++) {
            // 队头下标滑出窗口则移除
            while (!deque.isEmpty() && deque.peekFirst() <= i - size) {
                deque.pollFirst();
            }
            // 队尾元素小于等于当前元素时，不可能再成为最大值
            while (!deque.isEmpty() && num[deque.peekLast()] <= num[i]) {
                deque.pollLast();
            }
            deque.offerLast(i);
            if (i >= size - 1) {
                result[count++] = num[deque.peekFirst()];
            }
        }
        return result;
    }

    public static void main(String[] args) {
        int[] num = {2, 3, 4, 2, 6, 2, 5, 1};
        System.out.println("滑动窗口最大值：" + Arrays.toString(maxInWindows(num, 3)));
    }
}
