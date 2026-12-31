import java.util.ArrayList;
import java.util.List;

/**
 * 没有重复项数字的全排列
 * 思路：回溯枚举每个位置，跳过已使用的数字，选择后递归、返回时撤销选择
 * 时间复杂度 O(n!)，空间复杂度 O(n!)
 */
public class Permute {
    /**
     * 求不含重复数字数组的所有排列
     */
    public static List<List<Integer>> permute(int[] nums) {
        List<List<Integer>> result = new ArrayList<>();
        boolean[] used = new boolean[nums.length];
        List<Integer> path = new ArrayList<>();
        backtrack(nums, used, path, result);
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
            used[i] = true;
            path.add(nums[i]);
            backtrack(nums, used, path, result);
            path.remove(path.size() - 1);
            used[i] = false;
        }
    }

    public static void main(String[] args) {
        System.out.println("数组 [1, 2, 3] 的所有排列：" + permute(new int[]{1, 2, 3}));
    }
}
