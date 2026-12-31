/**
 * 判断是否为平衡二叉树
 * 思路：后序遍历求子树高度，任一子树左右高度差超过 1 或子树已不平衡时返回 -1 作为标记
 * 时间复杂度 O(n)，空间复杂度 O(h)，h 为树高
 */
public class IsBalanced {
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
     * 求子树高度，不平衡时返回 -1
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
     * 判断二叉树是否为平衡二叉树
     */
    public static boolean isBalanced(TreeNode root) {
        return height(root) != -1;
    }

    public static void main(String[] args) {
        // 平衡二叉树：{1, 2, 3, 4, 5}
        TreeNode balanced = new TreeNode(1,
                new TreeNode(2, new TreeNode(4), new TreeNode(5)),
                new TreeNode(3));
        // 不平衡二叉树：{1, 2, 3, 4, null, 5, null, 6}
        TreeNode unbalanced = new TreeNode(1,
                new TreeNode(2, new TreeNode(4, new TreeNode(6), null), new TreeNode(5)),
                new TreeNode(3));
        System.out.println("平衡二叉树：" + isBalanced(balanced));
        System.out.println("不平衡二叉树：" + isBalanced(unbalanced));
    }
}
