import java.util.Arrays;

/**
 * 合并区间
 * 思路：先按区间起点升序排序，再依次合并有重叠的区间，重叠时扩展当前区间的右端点
 * 时间复杂度 O(n log n)，空间复杂度 O(n)
 */
public class MergeIntervals {
    /**
     * 合并所有重叠的区间
     */
    public static int[][] mergeIntervals(int[][] intervals) {
        if (intervals.length == 0) {
            return new int[0][0];
        }
        int[][] sorted = new int[intervals.length][2];
        for (int i = 0; i < intervals.length; i++) {
            sorted[i][0] = intervals[i][0];
            sorted[i][1] = intervals[i][1];
        }
        Arrays.sort(sorted, (a, b) -> Integer.compare(a[0], b[0]));
        int[][] result = new int[intervals.length][2];
        int count = 0;
        for (int i = 0; i < sorted.length; i++) {
            if (count > 0 && sorted[i][0] <= result[count - 1][1]) {
                result[count - 1][1] = Math.max(result[count - 1][1], sorted[i][1]);
            }
            else {
                result[count][0] = sorted[i][0];
                result[count][1] = sorted[i][1];
                count++;
            }
        }
        int[][] merged = new int[count][2];
        for (int i = 0; i < count; i++) {
            merged[i][0] = result[i][0];
            merged[i][1] = result[i][1];
        }
        return merged;
    }

    public static void main(String[] args) {
        int[][] intervals = {{1, 3}, {2, 6}, {8, 10}, {15, 18}};
        int[][] merged = mergeIntervals(intervals);
        StringBuilder text = new StringBuilder();
        for (int i = 0; i < merged.length; i++) {
            if (i > 0) {
                text.append(", ");
            }
            text.append("[").append(merged[i][0]).append(", ").append(merged[i][1]).append("]");
        }
        System.out.println("合并后的区间：[" + text + "]");
    }
}
