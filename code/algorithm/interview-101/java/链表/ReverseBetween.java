/**
 * 链表内指定区间反转
 * 思路：哨兵结点定位第 m 个结点的前驱，再逐个把区间内后续结点插到前驱之后完成反转
 * 时间复杂度 O(n)，空间复杂度 O(1)
 */
public class ReverseBetween {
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
     * 反转链表中第 m 个到第 n 个结点
     */
    public static ListNode reverseBetween(ListNode head, int m, int n) {
        // 哨兵结点，便于处理 m = 1
        ListNode dummy = new ListNode(0);
        dummy.next = head;
        ListNode prev = dummy;
        // 找到第 m 个结点的前驱
        for (int i = 1; i < m; i++) {
            prev = prev.next;
        }

        ListNode current = prev.next;
        for (int i = 0; i < n - m; i++) {
            // 把 current 的后继插到 prev 后面
            ListNode next = current.next;
            current.next = next.next;
            next.next = prev.next;
            prev.next = next;
        }
        return dummy.next;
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
        // 反转 1 -> 2 -> 3 -> 4 -> 5 中第 2 到第 4 个结点
        ListNode result = reverseBetween(buildList(new int[] {1, 2, 3, 4, 5}), 2, 4);
        printList("反转第 2 到第 4 个结点后", result);
    }
}
