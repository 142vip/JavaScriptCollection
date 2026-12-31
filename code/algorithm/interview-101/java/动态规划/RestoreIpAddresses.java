import java.util.ArrayList;
import java.util.List;

/**
 * 数字字符串转化成 IP 地址
 * 思路：回溯枚举每段 1~3 位数字，剪枝处理剩余长度不足或超出、前导零以及大于 255 的情况，切满 4 段且用完字符时收集结果
 * 时间复杂度 O(3^4)，空间复杂度 O(4)
 */
public class RestoreIpAddresses {
    /**
     * 回溯切分 IP 段
     */
    private static void backtrack(String nums, int start, List<String> segments, List<String> result) {
        if (segments.size() == 4) {
            if (start == nums.length()) {
                result.add(String.join(".", segments));
            }
            return;
        }
        for (int length = 1; length <= 3 && start + length <= nums.length(); length++) {
            if (nums.length() - (start + length) > (4 - segments.size() - 1) * 3) {
                continue;
            }
            if (length > 1 && nums.charAt(start) == '0') {
                break;
            }
            String segment = nums.substring(start, start + length);
            if (Integer.parseInt(segment) > 255) {
                break;
            }
            segments.add(segment);
            backtrack(nums, start + length, segments, result);
            segments.remove(segments.size() - 1);
        }
    }

    /**
     * 求所有合法 IP 地址
     */
    public static List<String> restoreIpAddresses(String nums) {
        List<String> result = new ArrayList<>();
        backtrack(nums, 0, new ArrayList<>(), result);
        return result;
    }

    public static void main(String[] args) {
        System.out.println("合法 IP 地址：" + restoreIpAddresses("25525511135"));
    }
}
