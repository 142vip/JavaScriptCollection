/**
 * 二叉树中两个结点的最近公共祖先
 * 思路：后序遍历，遇到目标结点直接返回；左右子树各返回一个结点时当前结点就是最近公共祖先
 * 时间复杂度 O(n)，空间复杂度 O(h)，h 为树高
 */
public class LowestCommonAncestorFromNode {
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
     * 在二叉树中寻找两个结点的最近公共祖先，找不到时返回 null
     */
    private static TreeNode find(TreeNode node, int o1, int o2) {
        if (node == null) {
            return null;
        }
        if (node.val == o1 || node.val == o2) {
            return node;
        }
        TreeNode left = find(node.left, o1, o2);
        TreeNode right = find(node.right, o1, o2);
        // 左右子树各找到一个，当前结点就是最近公共祖先
        if (left != null && right != null) {
            return node;
        }
        return left != null ? left : right;
    }

    /**
     * 在二叉树中寻找两个结点的最近公共祖先，找不到时返回 -1
     */
    public static int lowestCommonAncestorFromNode(TreeNode root, int o1, int o2) {
        TreeNode result = find(root, o1, o2);
        return result == null ? -1 : result.val;
    }

    public static void main(String[] args) {
        // 构造示例用的二叉树：{3, 5, 1, 6, 2, 0, 8, null, null, 7, 4}
        TreeNode root = new TreeNode(3,
                new TreeNode(5,
                        new TreeNode(6),
                        new TreeNode(2, new TreeNode(7), new TreeNode(4))),
                new TreeNode(1, new TreeNode(0), new TreeNode(8)));
        System.out.println("结点 5 和 1 的最近公共祖先：" + lowestCommonAncestorFromNode(root, 5, 1));
    }
}
