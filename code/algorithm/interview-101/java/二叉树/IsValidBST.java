/**
 * 验证二叉搜索树
 * 思路：递归校验每个结点的值是否落在由祖先结点决定的上下界开区间内
 * 时间复杂度 O(n)，空间复杂度 O(h)，h 为树高
 */
public class IsValidBST {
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
     * 判断二叉树是否为二叉搜索树
     */
    public static boolean isValidBST(TreeNode root) {
        return validate(root, Long.MIN_VALUE, Long.MAX_VALUE);
    }

    /**
     * 递归校验结点值是否落在上下界开区间内
     */
    private static boolean validate(TreeNode node, long low, long high) {
        if (node == null) {
            return true;
        }
        if (node.val <= low || node.val >= high) {
            return false;
        }
        return validate(node.left, low, node.val) && validate(node.right, node.val, high);
    }

    public static void main(String[] args) {
        // 二叉搜索树：{2, 1, 3}
        TreeNode valid = new TreeNode(2, new TreeNode(1), new TreeNode(3));
        // 非二叉搜索树：{5, 1, 4, null, null, 3, 6}
        TreeNode invalid = new TreeNode(5,
                new TreeNode(1),
                new TreeNode(4, new TreeNode(3), new TreeNode(6)));
        System.out.println("二叉树 [2, 1, 3] 是否为二叉搜索树：" + isValidBST(valid));
        System.out.println("二叉树 [5, 1, 4, null, null, 3, 6] 是否为二叉搜索树：" + isValidBST(invalid));
    }
}
