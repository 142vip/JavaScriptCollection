/**
 * 合并两个有序的数组
 * 思路：采用双指针分别遍历两个升序数组，每次取较小值追加到结果中，最后拼接剩余元素
 * 时间复杂度 O(m + n)，空间复杂度 O(m + n)
 */
public class MergeSortedArray {
    /**
     * 合并两个升序数组
     */
    public static int[] mergeSortedArray(int[] a, int[] b) {
        int[] result = new int[a.length + b.length];
        int i = 0;
        int j = 0;
        int count = 0;
        while (i < a.length && j < b.length) {
            if (a[i] <= b[j]) {
                result[count] = a[i];
                i++;
            }
            else {
                result[count] = b[j];
                j++;
            }
            count++;
        }
        while (i < a.length) {
            result[count] = a[i];
            i++;
            count++;
        }
        while (j < b.length) {
            result[count] = b[j];
            j++;
            count++;
        }
        return result;
    }

    public static void main(String[] args) {
        int[] merged = mergeSortedArray(new int[]{1, 3, 5}, new int[]{2, 4, 6});
        StringBuilder text = new StringBuilder();
        for (int i = 0; i < merged.length; i++) {
            if (i > 0) {
                text.append(", ");
            }
            text.append(merged[i]);
        }
        System.out.println("合并后的升序数组：[" + text + "]");
    }
}
