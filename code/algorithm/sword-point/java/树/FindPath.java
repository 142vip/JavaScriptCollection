import java.util.ArrayList;
import java.util.List;

/**
 * 二叉树中和为某一值的路径
 * 思路：DFS 遍历时维护当前路径和剩余目标值，到达叶子且剩余值为 0 时记录整条路径
 * 时间复杂度 O(n^2)（最坏情况需要复制所有路径），空间复杂度 O(n)
 */
public class FindPath {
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
     * 找出所有根结点到叶子结点路径和等于 target 的路径
     */
    public static List<List<Integer>> findPath(TreeNode root, int target) {
        List<List<Integer>> result = new ArrayList<>();
        List<Integer> path = new ArrayList<>();
        dfs(root, target, path, result);
        return result;
    }

    /**
     * DFS 收集路径
     */
    private static void dfs(TreeNode node, int remain, List<Integer> path, List<List<Integer>> result) {
        if (node == null) {
            return;
        }
        path.add(node.val);
        int rest = remain - node.val;
        if (node.left == null && node.right == null && rest == 0) {
            result.add(new ArrayList<>(path));
        }
        dfs(node.left, rest, path, result);
        dfs(node.right, rest, path, result);
        path.remove(path.size() - 1);
    }

    public static void main(String[] args) {
        // 构造示例用的二叉树：{5, 4, 8, 11, null, 13, 4, 7, 2, null, null, 5, 1}
        TreeNode root = new TreeNode(5,
                new TreeNode(4,
                        new TreeNode(11, new TreeNode(7), new TreeNode(2)),
                        null),
                new TreeNode(8,
                        new TreeNode(13),
                        new TreeNode(4, new TreeNode(5), new TreeNode(1))));
        System.out.println("路径为：" + findPath(root, 22));
    }
}
