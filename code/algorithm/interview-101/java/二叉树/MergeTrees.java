import java.util.ArrayList;
import java.util.List;

/**
 * 合并二叉树
 * 思路：两棵树同步递归，结点都存在时值相加，某棵树的结点为空时直接返回另一棵树的结点
 * 时间复杂度 O(m + n)，空间复杂度 O(h)，h 为树高
 */
public class MergeTrees {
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
     * 合并两棵二叉树
     */
    public static TreeNode mergeTrees(TreeNode t1, TreeNode t2) {
        if (t1 == null) {
            return t2;
        }
        if (t2 == null) {
            return t1;
        }
        t1.val += t2.val;
        t1.left = mergeTrees(t1.left, t2.left);
        t1.right = mergeTrees(t1.right, t2.right);
        return t1;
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
        // 第一棵树：{1, 3, 2, 5}，第二棵树：{2, 1, 3, null, 4, null, 7}
        TreeNode t1 = new TreeNode(1,
                new TreeNode(3, new TreeNode(5), null),
                new TreeNode(2));
        TreeNode t2 = new TreeNode(2,
                new TreeNode(1, null, new TreeNode(4)),
                new TreeNode(3, null, new TreeNode(7)));
        TreeNode merged = mergeTrees(t1, t2);
        System.out.println("合并后的前序遍历：" + preorder(merged));
    }
}
