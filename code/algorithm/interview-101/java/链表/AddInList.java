/**
 * 链表相加（二）
 * 思路：先反转两个链表使低位在头部，逐位相加并记录进位，最后把结果链表再反转回来
 * 时间复杂度 O(n + m)，空间复杂度 O(1)
 */
public class AddInList {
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
     * 反转单链表
     */
    private static ListNode reverse(ListNode head) {
        ListNode prev = null;
        ListNode current = head;
        while (current != null) {
            ListNode next = current.next;
            current.next = prev;
            prev = current;
            current = next;
        }
        return prev;
    }

    /**
     * 两个链表代表的整数相加
     */
    public static ListNode addInList(ListNode head1, ListNode head2) {
        ListNode l1 = reverse(head1);
        ListNode l2 = reverse(head2);
        ListNode dummy = new ListNode(0);
        ListNode current = dummy;
        int carry = 0;
        while (l1 != null || l2 != null || carry != 0) {
            int sum = (l1 != null ? l1.val : 0) + (l2 != null ? l2.val : 0) + carry;
            current.next = new ListNode(sum % 10);
            current = current.next;
            carry = sum / 10;
            if (l1 != null) {
                l1 = l1.next;
            }
            if (l2 != null) {
                l2 = l2.next;
            }
        }
        return reverse(dummy.next);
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
     * 输出链表
     */
    private static void printList(String label, ListNode head) {
        StringBuilder sb = new StringBuilder();
        for (ListNode node = head; node != null; node = node.next) {
            if (sb.length() > 0) {
                sb.append(", ");
            }
            sb.append(node.val);
        }
        System.out.println(label + "：[" + sb + "]");
    }

    public static void main(String[] args) {
        // 链表 1 -> 2 -> 3 表示整数 123，链表 9 -> 9 表示整数 99
        ListNode head1 = buildList(new int[] {1, 2, 3});
        ListNode head2 = buildList(new int[] {9, 9});
        printList("两数相加结果", addInList(head1, head2));
    }
}
