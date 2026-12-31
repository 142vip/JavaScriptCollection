/**
 * 数组中出现次数超过一半的数字
 * 思路：摩尔投票法，用候选值与票数两两抵消不同的数字，票数为 0 时更换候选值，遍历结束后剩下的候选值即为答案
 * 时间复杂度 O(n)，空间复杂度 O(1)
 */
public class MoreThanHalfNum {
    /**
     * 找出出现次数超过数组长度一半的数字
     */
    public static int moreThanHalfNum(int[] numbers) {
        int candidate = numbers[0];
        int count = 0;
        for (int num : numbers) {
            if (count == 0) {
                candidate = num;
                count = 1;
            }
            else if (num == candidate) {
                count += 1;
            }
            else {
                count -= 1;
            }
        }
        return candidate;
    }

    public static void main(String[] args) {
        int[] numbers = {1, 2, 3, 2, 2};
        System.out.println("出现次数超过一半的数字：" + moreThanHalfNum(numbers));
    }
}
