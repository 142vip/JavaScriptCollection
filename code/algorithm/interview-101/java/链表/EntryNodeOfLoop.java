/**
 * 链表中环的入口结点
 * 思路：快慢指针先找到相遇点，再把一个指针放回头结点，两个指针同步前进，再次相遇处就是环的入口
 * 时间复杂度 O(n)，空间复杂度 O(1)
 */
public class EntryNodeOfLoop {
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
     * 寻找链表中环的入口结点，无环时返回 null
     */
    public static ListNode entryNodeOfLoop(ListNode pHead) {
        ListNode slow = pHead;
        ListNode fast = pHead;
        // 先判断是否有环，并找到相遇点
        while (fast != null && fast.next != null) {
            slow = slow.next;
            fast = fast.next.next;
            if (slow == fast) {
                break;
            }
        }
        if (fast == null || fast.next == null) {
            return null;
        }

        // 一个指针回到头结点，两个指针同步前进
        ListNode left = pHead;
        ListNode right = slow;
        while (left != right) {
            left = left.next;
            right = right.next;
        }
        return left;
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
     * 输出环的入口结点
     */
    private static void printEntry(String label, ListNode node) {
        if (node == null) {
            System.out.println(label + "：null");
        } else {
            System.out.println(label + "：" + node.val);
        }
    }

    public static void main(String[] args) {
        // 构造带环链表：1 -> 2 -> 3 -> 4 -> 5，尾结点指回 3，入口为 3
        ListNode loopHead = buildList(new int[] {1, 2, 3, 4, 5});
        ListNode tail = loopHead;
        while (tail.next != null) {
            tail = tail.next;
        }
        tail.next = loopHead.next.next;
        // 构造无环链表：1 -> 2 -> 3
        ListNode plainHead = buildList(new int[] {1, 2, 3});
        printEntry("环的入口结点", entryNodeOfLoop(loopHead));
        printEntry("无环链表的返回结果", entryNodeOfLoop(plainHead));
    }
}
