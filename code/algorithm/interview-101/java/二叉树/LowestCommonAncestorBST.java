/**
 * 二叉搜索树的最近公共祖先
 * 思路：利用二叉搜索树的有序性，从根结点开始比较，两结点都在同一侧时继续下移，第一次分叉或命中时即为最近公共祖先
 * 时间复杂度 O(h)，空间复杂度 O(1)，h 为树高
 */
public class LowestCommonAncestorBST {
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
     * 在二叉搜索树中查找最近公共祖先
     */
    public static TreeNode lowestCommonAncestorBST(TreeNode root, TreeNode p, TreeNode q) {
        TreeNode current = root;
        while (current != null) {
            // 两个结点都在当前结点左侧，往左子树继续查找
            if (current.val > p.val && current.val > q.val) {
                current = current.left;
            }
            // 两个结点都在当前结点右侧，往右子树继续查找
            else if (current.val < p.val && current.val < q.val) {
                current = current.right;
            }
            else {
                return current;
            }
        }
        return null;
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
        // 构造示例用的二叉搜索树：{6, 2, 8, 0, 4, 7, 9, null, null, 3, 5}
        TreeNode root = new TreeNode(6,
                new TreeNode(2, new TreeNode(0), new TreeNode(4, new TreeNode(3), new TreeNode(5))),
                new TreeNode(8, new TreeNode(7), new TreeNode(9)));
        TreeNode first = lowestCommonAncestorBST(root, findNode(root, 2), findNode(root, 8));
        TreeNode second = lowestCommonAncestorBST(root, findNode(root, 2), findNode(root, 4));
        System.out.println("结点 2 和结点 8 的最近公共祖先：" + first.val);
        System.out.println("结点 2 和结点 4 的最近公共祖先：" + second.val);
    }
}
