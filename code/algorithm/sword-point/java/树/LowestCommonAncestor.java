/**
 * 二叉搜索树的最近公共祖先
 * 思路：从根结点出发，两个结点都小于当前值就走左子树，都大于就走右子树，否则当前结点就是最近公共祖先
 * 时间复杂度 O(h)，空间复杂度 O(1)，h 为树高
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
     * 二叉搜索树中两个结点的最近公共祖先，不存在时返回 -1
     */
    public static int lowestCommonAncestor(TreeNode root, int p, int q) {
        TreeNode node = root;
        while (node != null) {
            if (p < node.val && q < node.val) {
                node = node.left;
            } else if (p > node.val && q > node.val) {
                node = node.right;
            } else {
                // 两点分居两侧，或者其中一个就是当前结点
                return node.val;
            }
        }
        return -1;
    }

    public static void main(String[] args) {
        // 构造示例用的二叉搜索树：{6, 2, 8, 0, 4, 7, 9, null, null, 3, 5}
        TreeNode root = new TreeNode(6,
                new TreeNode(2,
                        new TreeNode(0),
                        new TreeNode(4, new TreeNode(3), new TreeNode(5))),
                new TreeNode(8, new TreeNode(7), new TreeNode(9)));
        System.out.println("结点 2 和 8 的最近公共祖先：" + lowestCommonAncestor(root, 2, 8));
    }
}
