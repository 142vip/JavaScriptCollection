import java.util.LinkedList;
import java.util.Queue;

/**
 * 判断是否为完全二叉树
 * 思路：层序遍历把空孩子也入队，遇到空结点后若再出现非空结点则不是完全二叉树
 * 时间复杂度 O(n)，空间复杂度 O(n)
 */
public class IsCompleteTree {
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
     * 判断是不是完全二叉树
     */
    public static boolean isCompleteTree(TreeNode root) {
        if (root == null) {
            return true;
        }
        // LinkedList 允许存入 null，便于把空孩子也入队
        Queue<TreeNode> queue = new LinkedList<>();
        queue.offer(root);
        boolean missing = false;
        while (!queue.isEmpty()) {
            TreeNode current = queue.poll();
            if (current == null) {
                missing = true;
                continue;
            }
            if (missing) {
                return false;
            }
            queue.offer(current.left);
            queue.offer(current.right);
        }
        return true;
    }

    public static void main(String[] args) {
        // 完全二叉树：{1, 2, 3, 4, 5}
        TreeNode complete = new TreeNode(1,
                new TreeNode(2, new TreeNode(4), new TreeNode(5)),
                new TreeNode(3));
        // 非完全二叉树：{1, 2, 3, null, 4}
        TreeNode incomplete = new TreeNode(1,
                new TreeNode(2, null, new TreeNode(4)),
                new TreeNode(3));
        System.out.println("二叉树 [1, 2, 3, 4, 5] 是否为完全二叉树：" + isCompleteTree(complete));
        System.out.println("二叉树 [1, 2, 3, null, 4] 是否为完全二叉树：" + isCompleteTree(incomplete));
    }
}
