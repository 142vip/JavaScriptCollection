import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;

/**
 * 有重复项数字的全排列
 * 思路：先排序让相同数字相邻，回溯时同一层跳过与前一个相同且前一个未使用的数字，完成去重
 * 时间复杂度 O(n! × n)，空间复杂度 O(n!)
 */
public class PermuteUnique {
    /**
     * 求可能包含重复数字数组的所有不重复排列
     */
    public static List<List<Integer>> permuteUnique(int[] nums) {
        int[] sorted = Arrays.copyOf(nums, nums.length);
        Arrays.sort(sorted);
        List<List<Integer>> result = new ArrayList<>();
        boolean[] used = new boolean[sorted.length];
        List<Integer> path = new ArrayList<>();
        backtrack(sorted, used, path, result);
        return result;
    }

    /**
     * 回溯枚举当前位置可以放置的数字
     */
    private static void backtrack(int[] nums, boolean[] used, List<Integer> path, List<List<Integer>> result) {
        if (path.size() == nums.length) {
            result.add(new ArrayList<>(path));
            return;
        }
        for (int i = 0; i < nums.length; i++) {
            if (used[i]) {
                continue;
            }
            if (i > 0 && nums[i] == nums[i - 1] && !used[i - 1]) {
                continue;
            }
            used[i] = true;
            path.add(nums[i]);
            backtrack(nums, used, path, result);
            path.remove(path.size() - 1);
            used[i] = false;
        }
    }

    public static void main(String[] args) {
        System.out.println("数组 [1, 1, 2] 的所有不重复排列：" + permuteUnique(new int[]{1, 1, 2}));
    }
}
