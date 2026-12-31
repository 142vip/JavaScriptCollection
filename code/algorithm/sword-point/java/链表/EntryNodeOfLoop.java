/**
 * 链表中环的入口结点
 * 思路：快慢指针判环，相遇后一个指针回到头结点，两指针同步前进再次相遇即为入口
 * 时间复杂度 O(n)，空间复杂度 O(1)
 */
public class EntryNodeOfLoop {
    /**
     * 单链表结点定义
     */
    static class ListNode {
        int val;
        ListNode next;

        ListNode(int val) {
            this.val = val;
        }
    }

    /**
     * 寻找链表中环的入口结点
     */
    public static ListNode entryNodeOfLoop(ListNode pHead) {
        ListNode slow = pHead;
        ListNode fast = pHead;

        while (fast != null && fast.next != null) {
            slow = slow.next;
            fast = fast.next.next;
            if (slow == fast) {
                // 一个指针回头结点，两者同步前进，再次相遇即为入口
                ListNode entry = pHead;
                while (entry != slow) {
                    entry = entry.next;
                    slow = slow.next;
                }
                return entry;
            }
        }
        return null;
    }

    /**
     * 用数组构建链表，方便本地演示
     */
    static ListNode buildList(int[] values) {
        ListNode dummy = new ListNode(0);
        ListNode tail = dummy;
        for (int value : values) {
            tail.next = new ListNode(value);
            tail = tail.next;
        }
        return dummy.next;
    }

    public static void main(String[] args) {
        // 构造带环链表：1 -> 2 -> 3 -> 4 -> 5，且 5 指回 3
        ListNode head = buildList(new int[]{1, 2, 3, 4, 5});
        ListNode[] nodes = new ListNode[5];
        ListNode cursor = head;
        for (int i = 0; i < 5; i++) {
            nodes[i] = cursor;
            cursor = cursor.next;
        }
        nodes[4].next = nodes[2];

        ListNode entry = entryNodeOfLoop(head);
        System.out.println("环入口结点：" + (entry == null ? "null" : entry.val));
        ListNode noLoop = entryNodeOfLoop(buildList(new int[]{1, 2}));
        System.out.println("无环链表结果：" + (noLoop == null ? "null" : noLoop.val));
    }
}
