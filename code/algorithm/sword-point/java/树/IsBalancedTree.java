/**
 * 平衡二叉树
 * 思路：后序遍历求树高，子树不平衡时直接返回 -1，任意结点左右子树高度差超过 1 视为不平衡
 * 时间复杂度 O(n)，空间复杂度 O(h)，h 为树高
 */
public class IsBalancedTree {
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
     * 求树高，同时判断是否平衡；不平衡时返回 -1
     */
    private static int height(TreeNode node) {
        if (node == null) {
            return 0;
        }
        int left = height(node.left);
        if (left == -1) {
            return -1;
        }
        int right = height(node.right);
        if (right == -1) {
            return -1;
        }
        if (Math.abs(left - right) > 1) {
            return -1;
        }
        return Math.max(left, right) + 1;
    }

    /**
     * 判断是否为平衡二叉树
     */
    public static boolean isBalanced(TreeNode root) {
        return height(root) != -1;
    }

    public static void main(String[] args) {
        // 第一棵树：{1, 2, 3}，左右子树高度都是 1
        TreeNode balanced = new TreeNode(1, new TreeNode(2), new TreeNode(3));
        // 第二棵树：{1, 2, null, 3}，左子树高度 2、右子树高度 0
        TreeNode unbalanced = new TreeNode(1, new TreeNode(2, new TreeNode(3), null), null);
        System.out.println("第一棵树是否平衡：" + isBalanced(balanced));
        System.out.println("第二棵树是否平衡：" + isBalanced(unbalanced));
    }
}
