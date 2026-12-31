/**
 * 从尾到头打印链表
 * 思路：从头遍历把结点值收集到数组，最后翻转数组输出
 * 时间复杂度 O(n)，空间复杂度 O(n)
 */
public class PrintListFromTailToHead {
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
     * 从尾到头返回链表的结点值
     */
    public static int[] printListFromTailToHead(ListNode head) {
        int length = 0;
        for (ListNode cur = head; cur != null; cur = cur.next) {
            length++;
        }
        int[] result = new int[length];
        int index = length - 1;
        for (ListNode cur = head; cur != null; cur = cur.next) {
            result[index--] = cur.val;
        }
        return result;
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
        int[] values = printListFromTailToHead(buildList(new int[]{1, 2, 3}));
        StringBuilder sb = new StringBuilder("[");
        for (int i = 0; i < values.length; i++) {
            sb.append(values[i]);
            if (i < values.length - 1) {
                sb.append(", ");
            }
        }
        System.out.println("从尾到头：" + sb.append("]"));
    }
}
