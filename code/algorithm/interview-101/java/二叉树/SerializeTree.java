/**
 * 二叉树的序列化与反序列化
 * 思路：前序遍历序列化，空结点用 # 占位，反序列化时按同样的前序顺序递归还原
 * 时间复杂度 O(n)，空间复杂度 O(h)，h 为树高
 */
public class SerializeTree {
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
     * 前序序列化二叉树
     */
    public static String serializeTree(TreeNode root) {
        StringBuilder sb = new StringBuilder();
        serializeNode(root, sb);
        if (sb.length() > 0) {
            // 去掉最后一个多余的逗号
            sb.setLength(sb.length() - 1);
        }
        return sb.toString();
    }

    /**
     * 前序遍历序列化单个子树
     */
    private static void serializeNode(TreeNode node, StringBuilder sb) {
        if (node == null) {
            sb.append("#,");
            return;
        }
        sb.append(node.val).append(',');
        serializeNode(node.left, sb);
        serializeNode(node.right, sb);
    }

    /**
     * 前序反序列化二叉树
     */
    public static TreeNode deserializeTree(String data) {
        if (data == null || data.isEmpty()) {
            return null;
        }
        String[] parts = data.split(",");
        int[] index = {0};
        return build(parts, index);
    }

    /**
     * 按前序顺序取出一个结点并递归构建子树
     */
    private static TreeNode build(String[] parts, int[] index) {
        if (index[0] >= parts.length) {
            return null;
        }
        String value = parts[index[0]++];
        if ("#".equals(value)) {
            return null;
        }
        TreeNode node = new TreeNode(Integer.parseInt(value));
        node.left = build(parts, index);
        node.right = build(parts, index);
        return node;
    }

    public static void main(String[] args) {
        // 构造示例用的二叉树：{1, 2, 3, 4, 5}
        TreeNode root = new TreeNode(1,
                new TreeNode(2, new TreeNode(4), new TreeNode(5)),
                new TreeNode(3));
        String data = serializeTree(root);
        System.out.println("序列化结果：" + data);
        TreeNode restored = deserializeTree(data);
        System.out.println("反序列化后再序列化：" + serializeTree(restored));
    }
}
