import java.util.ArrayDeque;
import java.util.Deque;

/**
 * 滑动窗口的最大值
 * 思路：单调递减队列存放下标，右移时弹出队尾比当前值小的下标，队头滑出窗口时移除，队头即为每个窗口的最大值
 * 时间复杂度 O(n)，空间复杂度 O(n)
 */
public class MaxInWindows {
    /**
     * 求每个滑动窗口中的最大值
     */
    public static int[] maxInWindows(int[] num, int size) {
        if (size <= 0 || size > num.length) {
            return new int[0];
        }
        int[] result = new int[num.length - size + 1];
        int count = 0;
        Deque<Integer> deque = new ArrayDeque<>();
        for (int i = 0; i < num.length; i++) {
            while (!deque.isEmpty() && num[deque.peekLast()] <= num[i]) {
                deque.pollLast();
            }
            deque.offerLast(i);
            if (deque.peekFirst() <= i - size) {
                deque.pollFirst();
            }
            if (i >= size - 1) {
                result[count] = num[deque.peekFirst()];
                count++;
            }
        }
        return result;
    }

    public static void main(String[] args) {
        int[] num = {2, 3, 4, 2, 6, 2, 5, 1};
        int[] windows = maxInWindows(num, 3);
        StringBuilder text = new StringBuilder();
        for (int i = 0; i < windows.length; i++) {
            if (i > 0) {
                text.append(", ");
            }
            text.append(windows[i]);
        }
        System.out.println("滑动窗口的最大值：[" + text + "]");
    }
}
