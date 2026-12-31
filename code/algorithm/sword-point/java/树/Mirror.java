import java.util.ArrayList;
import java.util.List;

/**
 * 二叉树的镜像
 * 思路：递归镜像左右子树，再把当前结点的左右孩子交换
 * 时间复杂度 O(n)，空间复杂度 O(h)，h 为树高
 */
public class Mirror {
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
     * 求二叉树的镜像（原地修改并返回根结点）
     */
    public static TreeNode mirror(TreeNode root) {
        if (root == null) {
            return null;
        }
        // 先分别镜像左右子树，再交换
        TreeNode left = mirror(root.left);
        TreeNode right = mirror(root.right);
        root.left = right;
        root.right = left;
        return root;
    }

    /**
     * 前序遍历收集结点值，用于验证镜像结果
     */
    private static void preOrder(TreeNode node, List<Integer> result) {
        if (node == null) {
            return;
        }
        result.add(node.val);
        preOrder(node.left, result);
        preOrder(node.right, result);
    }

    public static void main(String[] args) {
        // 构造示例用的二叉树：1(2(4, null), 3(null, 5))
        TreeNode root = new TreeNode(1,
                new TreeNode(2, new TreeNode(4), null),
                new TreeNode(3, null, new TreeNode(5)));
        root = mirror(root);
        List<Integer> values = new ArrayList<>();
        preOrder(root, values);
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < values.size(); i++) {
            if (i > 0) {
                sb.append(", ");
            }
            sb.append(values.get(i));
        }
        System.out.println("镜像后的前序遍历：" + sb);
    }
}
