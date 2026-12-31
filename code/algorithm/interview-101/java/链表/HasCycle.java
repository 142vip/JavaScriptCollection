/**
 * 判断链表中是否有环
 * 思路：快慢指针，快指针每次走两步，慢指针每次走一步，如果两者相遇则存在环
 * 时间复杂度 O(n)，空间复杂度 O(1)
 */
public class HasCycle {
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
     * 判断链表是否有环
     */
    public static boolean hasCycle(ListNode head) {
        ListNode slow = head;
        ListNode fast = head;
        while (fast != null && fast.next != null) {
            slow = slow.next;
            fast = fast.next.next;
            if (slow == fast) {
                return true;
            }
        }
        return false;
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

    public static void main(String[] args) {
        // 有环链表：1 -> 2 -> 3 -> 4，尾结点指回 2
        ListNode loopHead = buildList(new int[] {1, 2, 3, 4});
        ListNode tail = loopHead;
        while (tail.next != null) {
            tail = tail.next;
        }
        tail.next = loopHead.next;
        // 无环链表：1 -> 2 -> 3
        ListNode plainHead = buildList(new int[] {1, 2, 3});
        System.out.println("有环链表：" + hasCycle(loopHead));
        System.out.println("无环链表：" + hasCycle(plainHead));
    }
}
