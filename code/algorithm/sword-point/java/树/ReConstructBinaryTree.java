import java.util.ArrayList;
import java.util.List;

/**
 * 重建二叉树
 * 思路：前序第一个值是根结点，在中序中找到根的位置即可划分左右子树，递归重建
 * 时间复杂度 O(n^2)，空间复杂度 O(n)
 */
public class ReConstructBinaryTree {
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
     * 根据前序遍历和中序遍历重建二叉树
     */
    public static TreeNode reConstructBinaryTree(int[] pre, int[] vin) {
        if (pre == null || vin == null || pre.length == 0 || vin.length == 0
                || pre.length != vin.length) {
            return null;
        }
        return build(pre, 0, vin, 0, pre.length);
    }

    /**
     * 按前序区间和对应中序区间递归重建子树
     */
    private static TreeNode build(int[] pre, int preStart, int[] vin, int vinStart, int length) {
        if (length <= 0) {
            return null;
        }
        int rootVal = pre[preStart];
        int rootIndex = -1;
        for (int i = 0; i < length; i++) {
            if (vin[vinStart + i] == rootVal) {
                rootIndex = i;
                break;
            }
        }
        if (rootIndex == -1) {
            return null;
        }
        TreeNode root = new TreeNode(rootVal);
        // 左子树结点个数等于根在中序区间中的下标
        root.left = build(pre, preStart + 1, vin, vinStart, rootIndex);
        root.right = build(pre, preStart + rootIndex + 1, vin, vinStart + rootIndex + 1,
                length - rootIndex - 1);
        return root;
    }

    /**
     * 前序遍历收集结点值
     */
    private static void collectPreOrder(TreeNode node, List<Integer> result) {
        if (node == null) {
            return;
        }
        result.add(node.val);
        collectPreOrder(node.left, result);
        collectPreOrder(node.right, result);
    }

    /**
     * 中序遍历收集结点值
     */
    private static void collectInOrder(TreeNode node, List<Integer> result) {
        if (node == null) {
            return;
        }
        collectInOrder(node.left, result);
        result.add(node.val);
        collectInOrder(node.right, result);
    }

    /**
     * 把结点值列表拼接成逗号分隔的文本
     */
    private static String join(List<Integer> values) {
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < values.size(); i++) {
            if (i > 0) {
                sb.append(", ");
            }
            sb.append(values.get(i));
        }
        return sb.toString();
    }

    public static void main(String[] args) {
        int[] pre = {1, 2, 4, 7, 3, 5, 6, 8};
        int[] vin = {4, 7, 2, 1, 5, 3, 8, 6};
        TreeNode root = reConstructBinaryTree(pre, vin);
        List<Integer> preOrder = new ArrayList<>();
        List<Integer> inOrder = new ArrayList<>();
        collectPreOrder(root, preOrder);
        collectInOrder(root, inOrder);
        System.out.println("重建结果的前序遍历：" + join(preOrder));
        System.out.println("重建结果的中序遍历：" + join(inOrder));
    }
}
