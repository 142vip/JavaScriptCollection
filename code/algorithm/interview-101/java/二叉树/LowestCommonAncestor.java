/**
 * 二叉树的最近公共祖先
 * 思路：后序遍历递归查找，左右子树分别返回找到的结点，若左右都非空则当前结点即为最近公共祖先，否则返回非空的一侧
 * 时间复杂度 O(n)，空间复杂度 O(h)，h 为树高
 */
public class LowestCommonAncestor {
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
     * 在二叉树中找到两个结点的最近公共祖先
     */
    public static TreeNode lowestCommonAncestor(TreeNode root, TreeNode p, TreeNode q) {
        if (root == null || root == p || root == q) {
            return root;
        }
        TreeNode left = lowestCommonAncestor(root.left, p, q);
        TreeNode right = lowestCommonAncestor(root.right, p, q);
        if (left != null && right != null) {
            return root;
        }
        return left != null ? left : right;
    }

    /**
     * 按结点值在树中查找结点
     */
    private static TreeNode findNode(TreeNode root, int val) {
        if (root == null) {
            return null;
        }
        if (root.val == val) {
            return root;
        }
        TreeNode found = findNode(root.left, val);
        if (found != null) {
            return found;
        }
        return findNode(root.right, val);
    }

    public static void main(String[] args) {
        // 构造示例用的二叉树：{3, 5, 1, 6, 2, 0, 8, null, null, 7, 4}
        TreeNode root = new TreeNode(3,
                new TreeNode(5, new TreeNode(6), new TreeNode(2, new TreeNode(7), new TreeNode(4))),
                new TreeNode(1, new TreeNode(0), new TreeNode(8)));
        TreeNode node5 = findNode(root, 5);
        TreeNode node1 = findNode(root, 1);
        TreeNode node4 = findNode(root, 4);
        TreeNode first = lowestCommonAncestor(root, node5, node1);
        TreeNode second = lowestCommonAncestor(root, node5, node4);
        System.out.println("结点 5 和结点 1 的最近公共祖先：" + first.val);
        System.out.println("结点 5 和结点 4 的最近公共祖先：" + second.val);
    }
}
