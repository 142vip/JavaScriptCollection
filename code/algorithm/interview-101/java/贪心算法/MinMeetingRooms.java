import java.util.Arrays;

/**
 * 主持人调度（二）
 * 思路：分别排序所有活动的开始时间和结束时间，双指针遍历开始时间，能与最早结束的活动衔接就复用主持人，否则新增一位
 * 时间复杂度 O(n log n)，空间复杂度 O(n)
 */
public class MinMeetingRooms {
    /**
     * 计算最少需要的主持人数量
     */
    public static int minMeetingRooms(int[][] intervals) {
        int n = intervals.length;
        if (n == 0) {
            return 0;
        }
        int[] starts = new int[n];
        int[] ends = new int[n];
        for (int i = 0; i < n; i++) {
            starts[i] = intervals[i][0];
            ends[i] = intervals[i][1];
        }
        Arrays.sort(starts);
        Arrays.sort(ends);
        int count = 0;
        int endIndex = 0;
        for (int i = 0; i < n; i++) {
            if (endIndex < n && starts[i] >= ends[endIndex]) {
                endIndex++;
            }
            else {
                count++;
            }
        }
        return count;
    }

    public static void main(String[] args) {
        int[][] intervals1 = {{0, 30}, {5, 10}, {15, 20}};
        System.out.println("活动 [[0, 30], [5, 10], [15, 20]] 最少需要的主持人数量：" + minMeetingRooms(intervals1));
        int[][] intervals2 = {{1, 2}, {3, 4}, {5, 6}};
        System.out.println("活动 [[1, 2], [3, 4], [5, 6]] 最少需要的主持人数量：" + minMeetingRooms(intervals2));
    }
}
