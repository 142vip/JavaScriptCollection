/**
 * 二叉树的下一个结点
 * 思路：有右子树时答案是右子树的最左结点；否则向上找第一个「当前结点在左子树」的父结点
 * 时间复杂度 O(h)，空间复杂度 O(1)，h 为树高
 */
public class GetNext {
    static class TreeLinkNode {
        int val;
        TreeLinkNode left;
        TreeLinkNode right;
        TreeLinkNode next;

        TreeLinkNode(int val) {
            this.val = val;
        }
    }

    /**
     * 获取二叉树中序遍历的下一个结点
     */
    public static TreeLinkNode getNext(TreeLinkNode pNode) {
        if (pNode == null) {
            return null;
        }

        // 情况 1：有右子树，回到右子树的最左结点
        if (pNode.right != null) {
            TreeLinkNode node = pNode.right;
            while (node.left != null) {
                node = node.left;
            }
            return node;
        }

        // 情况 2、3：向上找第一个「当前结点在左子树」的父结点
        TreeLinkNode current = pNode;
        TreeLinkNode parent = current.next;
        while (parent != null && parent.right == current) {
            current = parent;
            parent = parent.next;
        }
        return parent;
    }

    /**
     * 输出指定结点值及其中序后继
     */
    private static void printNext(int val, TreeLinkNode node) {
        TreeLinkNode next = getNext(node);
        if (next == null) {
            System.out.println("结点 " + val + " 的后继：null");
        } else {
            System.out.println("结点 " + val + " 的后继：" + next.val);
        }
    }

    public static void main(String[] args) {
        // 构造示例用的二叉树，并补齐指向父结点的 next 指针
        //       1
        //      / \
        //     2   3
        //    / \
        //   4   5
        TreeLinkNode node1 = new TreeLinkNode(1);
        TreeLinkNode node2 = new TreeLinkNode(2);
        TreeLinkNode node3 = new TreeLinkNode(3);
        TreeLinkNode node4 = new TreeLinkNode(4);
        TreeLinkNode node5 = new TreeLinkNode(5);
        node1.left = node2;
        node1.right = node3;
        node2.left = node4;
        node2.right = node5;
        node2.next = node1;
        node3.next = node1;
        node4.next = node2;
        node5.next = node2;

        printNext(4, node4);
        printNext(2, node2);
        printNext(5, node5);
        printNext(3, node3);
    }
}
