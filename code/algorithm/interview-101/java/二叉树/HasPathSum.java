/**
 * 二叉树中和为某一值的路径（是否存在）
 * 思路：递归将目标值减去当前结点值，到达叶子结点时判断剩余目标是否等于叶子结点值
 * 时间复杂度 O(n)，空间复杂度 O(h)，h 为树高
 */
public class HasPathSum {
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
     * 判断是否存在根结点到叶子结点路径和等于目标值
     */
    public static boolean hasPathSum(TreeNode root, int sum) {
        if (root == null) {
            return false;
        }
        // 叶子结点：路径已经走完，判断剩余目标是否等于当前值
        if (root.left == null && root.right == null) {
            return root.val == sum;
        }
        return hasPathSum(root.left, sum - root.val) || hasPathSum(root.right, sum - root.val);
    }

    public static void main(String[] args) {
        // 构造示例用的二叉树：{5, 4, 8, 11, null, 13, 4, 7, 2, null, null, null, 1}
        TreeNode root = new TreeNode(5,
                new TreeNode(4, new TreeNode(11, new TreeNode(7), new TreeNode(2)), null),
                new TreeNode(8, new TreeNode(13), new TreeNode(4, null, new TreeNode(1))));
        System.out.println("路径和 22 是否存在：" + hasPathSum(root, 22));
        System.out.println("路径和 100 是否存在：" + hasPathSum(root, 100));
    }
}
