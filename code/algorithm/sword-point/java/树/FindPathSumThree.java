import java.util.HashMap;
import java.util.Map;

/**
 * 二叉树中和为某一值的路径（任意结点出发向下）
 * 思路：DFS 维护根到当前结点的前缀和，用哈希表记录祖先链上前缀和出现的次数
 * 时间复杂度 O(n)，空间复杂度 O(n)
 */
public class FindPathSumThree {
    static class TreeNode {
        int val;
        TreeNode left;
        TreeNode right;

        TreeNode(int val) {
            this(val, null, null);
        }

        TreeNode(int val, TreeNode left, TreeNode right) {
            this.val = val;
            this.left = left;
            this.right = right;
        }
    }

    /**
     * 统计二叉树中和为 sum 的向下路径条数
     */
    public static int findPathSumThree(TreeNode root, int sum) {
        Map<Integer, Integer> prefixCount = new HashMap<>();
        prefixCount.put(0, 1);
        int[] count = {0};
        dfs(root, 0, sum, prefixCount, count);
        return count[0];
    }

    /**
     * DFS 统计路径条数
     */
    private static void dfs(TreeNode node, int prefix, int sum,
                            Map<Integer, Integer> prefixCount, int[] count) {
        if (node == null) {
            return;
        }
        int current = prefix + node.val;
        // 当前前缀和减去 sum 出现过几次，就有几条路径以当前结点结尾
        count[0] += prefixCount.getOrDefault(current - sum, 0);
        prefixCount.put(current, prefixCount.getOrDefault(current, 0) + 1);
        dfs(node.left, current, sum, prefixCount, count);
        dfs(node.right, current, sum, prefixCount, count);
        // 离开当前子树时恢复计数
        int previous = prefixCount.get(current);
        if (previous <= 1) {
            prefixCount.remove(current);
        } else {
            prefixCount.put(current, previous - 1);
        }
    }

    public static void main(String[] args) {
        // 构造示例用的二叉树：{10, 5, -3, 3, 2, null, 11, 3, -2, null, 1}
        TreeNode root = new TreeNode(10,
                new TreeNode(5,
                        new TreeNode(3, new TreeNode(3), new TreeNode(-2)),
                        new TreeNode(2, null, new TreeNode(1))),
                new TreeNode(-3,
                        null,
                        new TreeNode(11)));
        System.out.println("和为 8 的路径条数：" + findPathSumThree(root, 8));
    }
}
