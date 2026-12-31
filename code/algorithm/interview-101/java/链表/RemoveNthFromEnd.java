/**
 * 删除链表的倒数第 n 个结点
 * 思路：哨兵结点配合快慢指针，快指针先走 n 步，再同步前进，快指针走到末尾时慢指针在待删结点的前驱
 * 时间复杂度 O(n)，空间复杂度 O(1)
 */
public class RemoveNthFromEnd {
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
     * 删除链表的倒数第 n 个结点
     */
    public static ListNode removeNthFromEnd(ListNode head, int n) {
        // 哨兵结点，处理删除头结点的场景
        ListNode dummy = new ListNode(0);
        dummy.next = head;
        ListNode fast = dummy;
        ListNode slow = dummy;

        // 快指针先走 n 步
        for (int i = 0; i < n; i++) {
            if (fast == null) {
                return dummy.next;
            }
            fast = fast.next;
        }
        // 快指针走到最后一个结点时，慢指针在待删结点的前驱
        if (fast == null) {
            return dummy.next;
        }
        while (fast.next != null) {
            fast = fast.next;
            slow = slow.next;
        }
        slow.next = slow.next.next;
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
        // 删除 1 -> 2 -> 3 -> 4 -> 5 的倒数第 2 个结点
        ListNode result = removeNthFromEnd(buildList(new int[] {1, 2, 3, 4, 5}), 2);
        printList("删除倒数第 2 个结点后", result);
    }
}
