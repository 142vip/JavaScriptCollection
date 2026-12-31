/**
 * 两个链表的第一个公共结点
 * 思路：两个指针分别从两个链表头出发，走完当前链表后切换到另一个链表头，相遇处即第一个公共结点
 * 时间复杂度 O(n + m)，空间复杂度 O(1)
 */
public class FindFirstCommonNode {
    static class ListNode {
        int val;
        ListNode next;

        ListNode(int val) {
            this(val, null);
        }

        ListNode(int val, ListNode next) {
            this.val = val;
            this.next = next;
        }
    }

    /**
     * 寻找两个链表的第一个公共结点，不存在时返回 null
     */
    public static ListNode findFirstCommonNode(ListNode pHead1, ListNode pHead2) {
        ListNode a = pHead1;
        ListNode b = pHead2;
        // 两个指针每轮各前进一步，走到末尾后切到另一个链表头
        while (a != b) {
            a = a == null ? pHead2 : a.next;
            b = b == null ? pHead1 : b.next;
        }
        return a;
    }

    /**
     * 把数组构建成单链表
     */
    private static ListNode buildList(int[] values) {
        ListNode dummy = new ListNode(0);
        ListNode tail = dummy;
        for (int value : values) {
            tail.next = new ListNode(value);
            tail = tail.next;
        }
        return dummy.next;
    }

    /**
     * 取链表的尾结点
     */
    private static ListNode tailOf(ListNode head) {
        ListNode current = head;
        while (current.next != null) {
            current = current.next;
        }
        return current;
    }

    /**
     * 输出结点值，空结点输出 null
     */
    private static void printNode(String label, ListNode node) {
        if (node == null) {
            System.out.println(label + "：null");
        } else {
            System.out.println(label + "：" + node.val);
        }
    }

    public static void main(String[] args) {
        // 两个链表共享尾部 6 -> 7
        ListNode common = buildList(new int[] {6, 7});
        ListNode head1 = buildList(new int[] {1, 2, 3});
        tailOf(head1).next = common;
        ListNode head2 = buildList(new int[] {4, 5});
        tailOf(head2).next = common;
        // 与链表一不相交的链表
        ListNode other = buildList(new int[] {5, 6, 7});
        printNode("第一个公共结点的值", findFirstCommonNode(head1, head2));
        printNode("不相交链表的返回结果", findFirstCommonNode(head1, other));
    }
}
