import java.util.ArrayList;
import java.util.List;

/**
 * 二叉树的镜像
 * 思路：递归交换每个结点的左右子树
 * 时间复杂度 O(n)，空间复杂度 O(h)，h 为树高
 */
public class MirrorTree {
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
     * 求二叉树的镜像（原地交换左右子树）
     */
    public static TreeNode mirrorTree(TreeNode root) {
        if (root == null) {
            return null;
        }
        TreeNode left = root.left;
        root.left = root.right;
        root.right = left;
        mirrorTree(root.left);
        mirrorTree(root.right);
        return root;
    }

    /**
     * 二叉树前序遍历
     */
    private static List<Integer> preorder(TreeNode root) {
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
        // 构造示例用的二叉树：{1, 2, 3, 4, 5}
        TreeNode root = new TreeNode(1,
                new TreeNode(2, new TreeNode(4), new TreeNode(5)),
                new TreeNode(3));
        TreeNode mirrored = mirrorTree(root);
        System.out.println("镜像后的前序遍历：" + preorder(mirrored));
    }
}
