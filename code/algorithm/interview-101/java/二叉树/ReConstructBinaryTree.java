import java.util.ArrayList;
import java.util.List;

/**
 * 根据前序遍历和中序遍历重建二叉树
 * 思路：前序遍历首元素为根结点，在中序遍历中找到根结点的位置划分左右子树区间，递归重建左右子树
 * 时间复杂度 O(n)，空间复杂度 O(n)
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
    public static TreeNode reConstructBinaryTree(int[] preorder, int[] inorder) {
        if (preorder.length == 0 || inorder.length == 0) {
            return null;
        }
        return build(preorder, 0, preorder.length - 1, inorder, 0, inorder.length - 1);
    }

    /**
     * 在区间内递归重建子树
     */
    private static TreeNode build(int[] preorder, int preStart, int preEnd,
                                  int[] inorder, int inStart, int inEnd) {
        if (preStart > preEnd || inStart > inEnd) {
            return null;
        }
        int rootValue = preorder[preStart];
        int middle = inStart;
        while (middle <= inEnd && inorder[middle] != rootValue) {
            middle++;
        }
        if (middle > inEnd) {
            return null;
        }
        int leftSize = middle - inStart;
        TreeNode root = new TreeNode(rootValue);
        root.left = build(preorder, preStart + 1, preStart + leftSize, inorder, inStart, middle - 1);
        root.right = build(preorder, preStart + leftSize + 1, preEnd, inorder, middle + 1, inEnd);
        return root;
    }

    /**
     * 二叉树前序遍历
     */
    private static List<Integer> preorderTraversal(TreeNode root) {
        List<Integer> result = new ArrayList<>();
        dfs(root, result);
        return result;
    }

    /**
     * 递归收集结点值
     */
    private static void dfs(TreeNode node, List<Integer> result) {
        if (node == null) {
            return;
        }
        result.add(node.val);
        dfs(node.left, result);
        dfs(node.right, result);
    }

    public static void main(String[] args) {
        // 前序遍历：[1, 2, 4, 5, 3]，中序遍历：[4, 2, 5, 1, 3]
        int[] preorder = {1, 2, 4, 5, 3};
        int[] inorder = {4, 2, 5, 1, 3};
        TreeNode root = reConstructBinaryTree(preorder, inorder);
        System.out.println("重建后二叉树的前序遍历：" + preorderTraversal(root));
    }
}
