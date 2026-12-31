/**
 * 树的子结构
 * 思路：先遍历树 A 的每个结点，用 isSame 判断以该结点为根的子树是否与树 B 匹配
 * 时间复杂度 O(n * m)，空间复杂度 O(h)，h 为树高
 */
public class HasSubtree {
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
     * 判断 rootB 是否为 rootA 的子结构
     */
    public static boolean hasSubtree(TreeNode pRoot1, TreeNode pRoot2) {
        if (pRoot1 == null || pRoot2 == null) {
            return false;
        }
        return isSame(pRoot1, pRoot2)
                || hasSubtree(pRoot1.left, pRoot2)
                || hasSubtree(pRoot1.right, pRoot2);
    }

    /**
     * 判断两棵树从当前结点开始是否结构相同
     */
    private static boolean isSame(TreeNode a, TreeNode b) {
        if (b == null) {
            return true;
        }
        if (a == null) {
            return false;
        }
        if (a.val != b.val) {
            return false;
        }
        return isSame(a.left, b.left) && isSame(a.right, b.right);
    }

    public static void main(String[] args) {
        // 构造示例用的树 A：8(8(9, 2(4, 7)), 7)
        TreeNode treeA = new TreeNode(8,
                new TreeNode(8,
                        new TreeNode(9),
                        new TreeNode(2, new TreeNode(4), new TreeNode(7))),
                new TreeNode(7));
        // 构造示例用的树 B：8(9, 2)
        TreeNode treeB = new TreeNode(8, new TreeNode(9), new TreeNode(2));
        System.out.println("B 是否为 A 的子结构：" + hasSubtree(treeA, treeB));
    }
}
