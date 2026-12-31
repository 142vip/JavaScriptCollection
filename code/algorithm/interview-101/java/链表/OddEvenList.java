/**
 * 链表的奇偶重排
 * 思路：用两个指针分别串起奇数位和偶数位结点，最后把偶数位链表接到奇数位链表末尾
 * 时间复杂度 O(n)，空间复杂度 O(1)
 */
public class OddEvenList {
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
     * 将链表的奇数位结点和偶数位结点分别排在一起
     */
    public static ListNode oddEvenList(ListNode head) {
        if (head == null || head.next == null) {
            return head;
        }
        ListNode odd = head;
        ListNode even = head.next;
        // 保存偶数链表的头结点，最后拼接
        ListNode evenHead = even;
        while (even != null && even.next != null) {
            ListNode nextOdd = even.next;
            odd.next = nextOdd;
            odd = nextOdd;
            even.next = nextOdd.next;
            even = nextOdd.next;
        }
        odd.next = evenHead;
        return head;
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
        // 奇偶重排 1 -> 2 -> 3 -> 4 -> 5
        ListNode result = oddEvenList(buildList(new int[] {1, 2, 3, 4, 5}));
        printList("奇偶重排结果", result);
    }
}
