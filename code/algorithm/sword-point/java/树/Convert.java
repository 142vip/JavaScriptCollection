/**
 * 二叉搜索树转换成排序的双向链表
 * 思路：中序遍历二叉搜索树得到递增序列，遍历时把当前结点和上一个结点双向连接
 * 时间复杂度 O(n)，空间复杂度 O(h)，h 为树高
 */
public class Convert {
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

    private static TreeNode head;
    private static TreeNode prev;

    /**
     * 中序遍历并串联双向链表
     */
    private static void inOrder(TreeNode node) {
        if (node == null) {
            return;
        }
        inOrder(node.left);
        if (prev == null) {
            // 中序第一个结点，作为链表头
            head = node;
        } else {
            prev.right = node;
            node.left = prev;
        }
        prev = node;
        inOrder(node.right);
    }

    /**
     * 二叉搜索树转换成排序的双向链表，返回链表头结点
     */
    public static TreeNode convert(TreeNode pRootOfTree) {
        if (pRootOfTree == null) {
            return null;
        }
        head = null;
        prev = null;
        inOrder(pRootOfTree);
        prev.right = null;
        return head;
    }

    public static void main(String[] args) {
        // 构造示例用的二叉搜索树：4(2(1, 3), 5)
        TreeNode root = new TreeNode(4,
                new TreeNode(2, new TreeNode(1), new TreeNode(3)),
                new TreeNode(5));
        TreeNode node = convert(root);
        StringBuilder sb = new StringBuilder();
        for (TreeNode current = node; current != null; current = current.right) {
            if (sb.length() > 0) {
                sb.append(", ");
            }
            sb.append(current.val);
        }
        System.out.println("双向链表：" + sb);
    }
}
