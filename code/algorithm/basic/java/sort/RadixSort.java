import java.util.Arrays;

/**
 * 基数排序（LSD，最低位优先）
 * 思路：从个位开始，按当前位把元素分配到 10 个桶中再按桶号收集回来，做完最高位后整个序列有序
 * 时间复杂度 O(d(n + r))，空间复杂度 O(n)，稳定排序，d 为最大数的位数，r 为基数 10
 */
public class RadixSort {
    /**
     * 对非负整数数组做基数排序
     */
    public static void radixSort(int[] a) {
        int n = a.length;
        if (n == 0) {
            return;
        }
        int maxVal = a[0];
        for (int i = 1; i < n; i++) {
            if (a[i] > maxVal) {
                maxVal = a[i];
            }
        }
        int[] tmp = new int[n];
        // exp = 1、10、100……依次取出个位、十位、百位
        for (int exp = 1; maxVal / exp > 0; exp *= 10) {
            int[] count = new int[10];
            for (int i = 0; i < n; i++) {
                count[(a[i] / exp) % 10]++; // 统计当前位各数字出现的次数
            }
            for (int i = 1; i < 10; i++) {
                count[i] += count[i - 1]; // 前缀和，确定每个桶的结束位置
            }
            // 倒序遍历回放，保证相同关键字的相对顺序不变
            for (int i = n - 1; i >= 0; i--) {
                int digit = (a[i] / exp) % 10;
                tmp[--count[digit]] = a[i];
            }
            for (int i = 0; i < n; i++) {
                a[i] = tmp[i];
            }
        }
    }

    public static void main(String[] args) {
        int[] a = {278, 109, 63, 930, 589, 184, 505};
        radixSort(a);
        System.out.println("数组 [278, 109, 63, 930, 589, 184, 505] 排序后的结果：" + Arrays.toString(a));
    }
}
