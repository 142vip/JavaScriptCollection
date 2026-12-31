/**
 * 二叉树的最大深度
 * 思路：递归求左右子树的最大深度，取较大值再加一即为当前子树的深度
 * 时间复杂度 O(n)，空间复杂度 O(h)，h 为树高
 */
public class MaxDepth {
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
     * 求二叉树的最大深度
     */
    public static int maxDepth(TreeNode root) {
        if (root == null) {
            return 0;
        }
        return 1 + Math.max(maxDepth(root.left), maxDepth(root.right));
    }

    public static void main(String[] args) {
        // 构造示例用的二叉树：{1, 2, 3, 4, 5}
        TreeNode root = new TreeNode(1,
                new TreeNode(2, new TreeNode(4), new TreeNode(5)),
                new TreeNode(3));
        System.out.println("二叉树的最大深度：" + maxDepth(root));
    }
}
