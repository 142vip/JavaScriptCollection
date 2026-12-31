import java.util.PriorityQueue;

/**
 * 最小的 K 个数
 * 思路：维护大小为 k 的大顶堆，遍历数组时若当前数小于堆顶则替换堆顶并下沉，遍历结束后堆中即为最小的 k 个数
 * 时间复杂度 O(n log k)，空间复杂度 O(k)
 */
public class GetLeastNumbers {
    /**
     * 求数组中最小的 k 个数（升序）
     */
    public static int[] getLeastNumbers(int[] input, int k) {
        if (k <= 0 || k > input.length) {
            return new int[0];
        }
        // 大顶堆，堆顶为当前已选数字中的最大值
        PriorityQueue<Integer> heap = new PriorityQueue<>((a, b) -> b - a);
        for (int value : input) {
            if (heap.size() < k) {
                heap.offer(value);
            }
            else if (value < heap.peek()) {
                heap.poll();
                heap.offer(value);
            }
        }
        int[] result = new int[k];
        for (int i = k - 1; i >= 0; i--) {
            result[i] = heap.poll();
        }
        return result;
    }

    public static void main(String[] args) {
        int[] input = {4, 5, 1, 6, 2, 7, 3, 8};
        int[] least = getLeastNumbers(input, 4);
        StringBuilder text = new StringBuilder();
        for (int i = 0; i < least.length; i++) {
            if (i > 0) {
                text.append(", ");
            }
            text.append(least[i]);
        }
        System.out.println("最小的 4 个数：[" + text + "]");
    }
}
