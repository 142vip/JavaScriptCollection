/**
 * 数组中出现次数超过一半的数字
 * 思路：摩尔投票法，不同数字两两抵消，最后留下的候选值再遍历一次确认是否真的超过一半
 * 时间复杂度 O(n)，空间复杂度 O(1)
 */
public class MoreThanHalfNum {
    /**
     * 找出出现次数超过数组长度一半的数字，不存在时返回 0
     */
    public static int moreThanHalfNum(int[] numbers) {
        if (numbers.length == 0) {
            return 0;
        }
        // 摩尔投票：不同数字两两抵消
        int candidate = numbers[0];
        int count = 0;
        for (int value : numbers) {
            if (count == 0) {
                candidate = value;
                count = 1;
            } else if (value == candidate) {
                count++;
            } else {
                count--;
            }
        }
        // 再遍历一次确认出现次数
        int times = 0;
        for (int value : numbers) {
            if (value == candidate) {
                times++;
            }
        }
        return times * 2 > numbers.length ? candidate : 0;
    }

    public static void main(String[] args) {
        int[] numbers = {1, 2, 3, 2, 2, 2, 5, 4, 2};
        System.out.println("出现次数超过一半的数字：" + moreThanHalfNum(numbers));
    }
}
