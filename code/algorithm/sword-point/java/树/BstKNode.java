import java.util.ArrayDeque;
import java.util.Deque;

/**
 * 二叉搜索树中第 k 小的结点
 * 思路：中序遍历二叉搜索树得到递增序列，遍历到第 k 个结点即为答案
 * 时间复杂度 O(h + k)，空间复杂度 O(h)，h 为树高
 */
public class BstKNode {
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
     * 二叉搜索树中第 k 小的结点，不存在时返回 null
     */
    public static TreeNode bstKNode(TreeNode root, int k) {
        if (root == null || k <= 0) {
            return null;
        }
        Deque<TreeNode> stack = new ArrayDeque<>();
        TreeNode current = root;
        while (current != null || !stack.isEmpty()) {
            // 一路向左，压入所有左子树的根
            while (current != null) {
                stack.push(current);
                current = current.left;
            }
            TreeNode node = stack.pop();
            k--;
            if (k == 0) {
                return node;
            }
            current = node.right;
        }
        return null;
    }

    public static void main(String[] args) {
        // 构造示例用的二叉搜索树：5(3(2, 4), 7(6, 8))
        TreeNode root = new TreeNode(5,
                new TreeNode(3, new TreeNode(2), new TreeNode(4)),
                new TreeNode(7, new TreeNode(6), new TreeNode(8)));
        TreeNode node = bstKNode(root, 3);
        System.out.println("第 3 小的结点：" + (node == null ? "null" : String.valueOf(node.val)));
    }
}
