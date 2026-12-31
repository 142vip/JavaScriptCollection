/**
 * 二叉树的深度
 * 思路：递归求左右子树深度的较大值，再加 1 得到当前子树的深度
 * 时间复杂度 O(n)，空间复杂度 O(h)，h 为树高
 */
public class TreeDepth {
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
     * 计算二叉树的深度
     */
    public static int treeDepth(TreeNode root) {
        if (root == null) {
            return 0;
        }
        return Math.max(treeDepth(root.left), treeDepth(root.right)) + 1;
    }

    public static void main(String[] args) {
        // 构造示例用的二叉树：{1, 2, 3, 4}
        TreeNode root = new TreeNode(1,
                new TreeNode(2, new TreeNode(4), null),
                new TreeNode(3));
        System.out.println("二叉树的深度：" + treeDepth(root));
    }
}
