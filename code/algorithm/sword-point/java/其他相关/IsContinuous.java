import java.util.Arrays;

/**
 * 扑克牌顺子
 * 思路：排序后统计大小王（0）的个数，再看非 0 牌之间的空隙总数能否被大小王补齐
 * 时间复杂度 O(n log n)，空间复杂度 O(n)
 */
public class IsContinuous {
    /**
     * 判断 5 张扑克牌能否组成顺子
     */
    public static boolean isContinuous(int[] numbers) {
        if (numbers.length != 5) {
            return false;
        }
        int[] sorted = numbers.clone();
        Arrays.sort(sorted);
        // 统计大小王（0）的个数
        int jokers = 0;
        while (jokers < sorted.length && sorted[jokers] == 0) {
            jokers++;
        }
        int gaps = 0;
        for (int i = jokers + 1; i < sorted.length; i++) {
            int diff = sorted[i] - sorted[i - 1];
            // 有重复牌，无法组成顺子
            if (diff == 0) {
                return false;
            }
            gaps += diff - 1;
        }
        return gaps <= jokers;
    }

    public static void main(String[] args) {
        System.out.println("能否组成顺子：" + isContinuous(new int[]{1, 3, 0, 5, 0}));
    }
}
