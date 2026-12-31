/**
 * 数组中只出现一次的两个数字
 * 思路：全体异或得到两个目标数字的异或和，取最低位的 1 作为分组依据，将数组分成两组分别异或得到两个数字，最后按升序返回
 * 时间复杂度 O(n)，空间复杂度 O(1)
 */
public class FindNumsAppearOnce {
    /**
     * 找出数组中只出现一次的两个数字
     */
    public static int[] findNumsAppearOnce(int[] array) {
        int xor = 0;
        for (int num : array) {
            xor ^= num;
        }
        int bit = 1;
        while ((xor & bit) == 0) {
            bit <<= 1;
        }
        int first = 0;
        int second = 0;
        for (int num : array) {
            if ((num & bit) == 0) {
                first ^= num;
            }
            else {
                second ^= num;
            }
        }
        return first < second ? new int[]{first, second} : new int[]{second, first};
    }

    public static void main(String[] args) {
        int[] result = findNumsAppearOnce(new int[]{1, 4, 1, 6});
        System.out.println("只出现一次的两个数字：[" + result[0] + ", " + result[1] + "]");
    }
}
