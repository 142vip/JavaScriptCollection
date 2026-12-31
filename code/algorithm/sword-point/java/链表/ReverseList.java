/**
 * 反转链表
 * 思路：三指针迭代，先用 next 保存后继，再把当前结点的 next 指回前驱
 * 时间复杂度 O(n)，空间复杂度 O(1)
 */
public class ReverseList {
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
     * 反转单链表
     */
    public static ListNode reverseList(ListNode pHead) {
        ListNode prev = null;
        ListNode current = pHead;
        while (current != null) {
            // 先保存后继，再改指针方向
            ListNode next = current.next;
            current.next = prev;
            prev = current;
            current = next;
        }
        return prev;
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

    /**
     * 把链表转成数组格式的字符串，方便打印结果
     */
    static String formatList(ListNode head) {
        StringBuilder sb = new StringBuilder("[");
        ListNode current = head;
        while (current != null) {
            sb.append(current.val);
            current = current.next;
            if (current != null) {
                sb.append(", ");
            }
        }
        return sb.append("]").toString();
    }

    public static void main(String[] args) {
        ListNode reversed = reverseList(buildList(new int[]{1, 2, 3}));
        System.out.println("反转结果：" + formatList(reversed));
    }
}
