/**
 * 对称的二叉树
 * 思路：对称意味着左右子树互为镜像，递归比较左子树的左孩子与右子树的右孩子、左子树的右孩子与右子树的左孩子
 * 时间复杂度 O(n)，空间复杂度 O(h)，h 为树高
 */
public class IsSymmetrical {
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
     * 判断两棵子树是否互为镜像
     */
    private static boolean isMirror(TreeNode a, TreeNode b) {
        if (a == null && b == null) {
            return true;
        }
        if (a == null || b == null) {
            return false;
        }
        return a.val == b.val && isMirror(a.left, b.right) && isMirror(a.right, b.left);
    }

    /**
     * 判断二叉树是否对称
     */
    public static boolean isSymmetrical(TreeNode root) {
        if (root == null) {
            return true;
        }
        return isMirror(root.left, root.right);
    }

    public static void main(String[] args) {
        // 对称的二叉树：{1, 2, 2, 3, 4, 4, 3}
        TreeNode symmetric = new TreeNode(1,
                new TreeNode(2, new TreeNode(3), new TreeNode(4)),
                new TreeNode(2, new TreeNode(4), new TreeNode(3)));
        // 不对称的二叉树：{1, 2, 2, null, 3, null, 3}
        TreeNode asymmetric = new TreeNode(1,
                new TreeNode(2, null, new TreeNode(3)),
                new TreeNode(2, null, new TreeNode(3)));
        System.out.println("二叉树 [1, 2, 2, 3, 4, 4, 3] 是否对称：" + isSymmetrical(symmetric));
        System.out.println("二叉树 [1, 2, 2, null, 3, null, 3] 是否对称：" + isSymmetrical(asymmetric));
    }
}
