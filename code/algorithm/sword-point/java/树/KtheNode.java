import java.util.ArrayDeque;
import java.util.Deque;

/**
 * 二叉搜索树的第 k 大节点
 * 思路：反向中序遍历（右-根-左）得到递减序列，遍历到第 k 个结点即为答案
 * 时间复杂度 O(h + k)，空间复杂度 O(h)，h 为树高
 */
public class KtheNode {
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
     * 二叉搜索树中第 k 大的结点值，不存在时返回 -1
     */
    public static int kthLargest(TreeNode root, int k) {
        if (root == null || k <= 0) {
            return -1;
        }
        Deque<TreeNode> stack = new ArrayDeque<>();
        TreeNode current = root;
        int count = 0;
        while (current != null || !stack.isEmpty()) {
            // 一路向右，得到降序遍历
            while (current != null) {
                stack.push(current);
                current = current.right;
            }
            TreeNode node = stack.pop();
            count++;
            if (count == k) {
                return node.val;
            }
            current = node.left;
        }
        return -1;
    }

    public static void main(String[] args) {
        // 构造示例用的二叉搜索树：5(3(2, 4), 7(6, 8))
        TreeNode root = new TreeNode(5,
                new TreeNode(3, new TreeNode(2), new TreeNode(4)),
                new TreeNode(7, new TreeNode(6), new TreeNode(8)));
        System.out.println("第 3 大的结点值：" + kthLargest(root, 3));
    }
}
