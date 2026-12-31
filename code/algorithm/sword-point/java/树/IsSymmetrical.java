/**
 * 对称的二叉树
 * 思路：比较一棵树的左子树和右子树是否互为镜像，递归时交叉比较外侧与内侧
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
     * 判断两棵树是否互为镜像
     */
    private static boolean compare(TreeNode a, TreeNode b) {
        if (a == null && b == null) {
            return true;
        }
        if (a == null || b == null) {
            return false;
        }
        if (a.val != b.val) {
            return false;
        }
        return compare(a.left, b.right) && compare(a.right, b.left);
    }

    /**
     * 判断二叉树是否对称
     */
    public static boolean isSymmetrical(TreeNode root) {
        if (root == null) {
            return true;
        }
        return compare(root.left, root.right);
    }

    public static void main(String[] args) {
        // 第一棵树：{1, 2, 2, 3, 4, 4, 3}
        TreeNode symmetrical = new TreeNode(1,
                new TreeNode(2, new TreeNode(3), new TreeNode(4)),
                new TreeNode(2, new TreeNode(4), new TreeNode(3)));
        // 第二棵树：{1, 2, 2, null, 3, null, 3}
        TreeNode asymmetrical = new TreeNode(1,
                new TreeNode(2, null, new TreeNode(3)),
                new TreeNode(2, null, new TreeNode(3)));
        System.out.println("第一棵树是否对称：" + isSymmetrical(symmetrical));
        System.out.println("第二棵树是否对称：" + isSymmetrical(asymmetrical));
    }
}
