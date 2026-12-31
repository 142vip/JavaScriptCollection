/**
 * 数组中只出现一次的两个数字
 * 思路：整体异或得到两个目标数的异或值，取最低位的 1 分组，两组分别异或还原出两个数
 * 时间复杂度 O(n)，空间复杂度 O(1)
 */
public class FindNumsAppearOnce {
    /**
     * 找出数组中只出现一次的两个数字，按升序返回
     */
    public static int[] findNumsAppearOnce(int[] nums) {
        // 全部异或，抵消出现两次的数
        int diff = 0;
        for (int value : nums) {
            diff ^= value;
        }
        // 取 diff 最低位的 1 作为分组依据
        int bit = diff & -diff;
        int a = 0;
        int b = 0;
        for (int value : nums) {
            if ((value & bit) == 0) {
                a ^= value;
            } else {
                b ^= value;
            }
        }
        return a < b ? new int[]{a, b} : new int[]{b, a};
    }

    public static void main(String[] args) {
        int[] result = findNumsAppearOnce(new int[]{1, 4, 1, 6});
        System.out.println("只出现一次的两个数字：[" + result[0] + ", " + result[1] + "]");
    }
}
