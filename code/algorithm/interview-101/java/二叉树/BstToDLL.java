/**
 * 二叉搜索树转为双向链表
 * 思路：中序遍历二叉搜索树得到有序序列，遍历过程中把相邻结点用 right 指向后继、left 指向前驱
 * 时间复杂度 O(n)，空间复杂度 O(h)，h 为树高
 */
public class BstToDLL {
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
     * 遍历过程中记录链表头结点与前驱结点
     */
    private static class Holder {
        TreeNode head;
        TreeNode prev;
    }

    /**
     * 将二叉搜索树转换为有序双向链表
     */
    public static TreeNode bstToDLL(TreeNode root) {
        Holder holder = new Holder();
        inorder(root, holder);
        return holder.head;
    }

    /**
     * 中序遍历，依次串联相邻结点
     */
    private static void inorder(TreeNode node, Holder holder) {
        if (node == null) {
            return;
        }
        inorder(node.left, holder);
        if (holder.prev == null) {
            holder.head = node;
        }
        else {
            holder.prev.right = node;
            node.left = holder.prev;
        }
        holder.prev = node;
        inorder(node.right, holder);
    }

    public static void main(String[] args) {
        // 构造示例用的二叉搜索树：{5, 3, 7, 2, 4, 6, 8}
        TreeNode root = new TreeNode(5,
                new TreeNode(3, new TreeNode(2), new TreeNode(4)),
                new TreeNode(7, new TreeNode(6), new TreeNode(8)));
        TreeNode head = bstToDLL(root);
        StringBuilder values = new StringBuilder();
        TreeNode current = head;
        while (current != null) {
            if (values.length() > 0) {
                values.append(", ");
            }
            values.append(current.val);
            current = current.right;
        }
        System.out.println("双向链表：" + values);
    }
}
