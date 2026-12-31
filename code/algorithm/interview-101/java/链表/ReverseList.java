/**
 * 反转链表
 * 思路：遍历链表并用 prev 指针记录已反转部分的头结点，逐个把当前结点的 next 指回 prev
 * 时间复杂度 O(n)，空间复杂度 O(1)
 */
public class ReverseList {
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
    public static ListNode reverseList(ListNode pHead) {
        ListNode prev = null;
        ListNode current = pHead;
        while (current != null) {
            // 先保存后继结点，防止断链
            ListNode next = current.next;
            current.next = prev;
            prev = current;
            current = next;
        }
        return prev;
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
        // 反转 1 -> 2 -> 3
        ListNode result = reverseList(buildList(new int[] {1, 2, 3}));
        printList("反转结果", result);
    }
}
