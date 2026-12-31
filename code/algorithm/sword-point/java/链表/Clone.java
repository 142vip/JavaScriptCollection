import java.util.HashMap;
import java.util.Map;

/**
 * 复杂链表的复制
 * 思路：哈希表记录「原结点 -> 新结点」，第一遍建新结点，第二遍通过映射连 next 和 random
 * 时间复杂度 O(n)，空间复杂度 O(n)
 */
public class Clone {
    /**
     * 复杂链表结点定义
     */
    static class RandomListNode {
        int label;
        RandomListNode next;
        RandomListNode random;

        RandomListNode(int label) {
            this.label = label;
        }
    }

    /**
     * 复杂链表的深拷贝
     */
    public static RandomListNode clone(RandomListNode pHead) {
        if (pHead == null) {
            return null;
        }

        // 记录原结点到新结点的映射
        Map<RandomListNode, RandomListNode> map = new HashMap<>();
        RandomListNode current = pHead;
        while (current != null) {
            map.put(current, new RandomListNode(current.label));
            current = current.next;
        }

        current = pHead;
        while (current != null) {
            RandomListNode copied = map.get(current);
            copied.next = current.next == null ? null : map.get(current.next);
            copied.random = current.random == null ? null : map.get(current.random);
            current = current.next;
        }
        return map.get(pHead);
    }

    public static void main(String[] args) {
        // 构造 1 -> 2 -> 3，random 分别指向 3、1、null
        RandomListNode n1 = new RandomListNode(1);
        RandomListNode n2 = new RandomListNode(2);
        RandomListNode n3 = new RandomListNode(3);
        n1.next = n2;
        n2.next = n3;
        n1.random = n3;
        n2.random = n1;

        RandomListNode copied = clone(n1);

        // 打印复制后的链表，同时检查是否所有结点都是新结点
        RandomListNode[] originals = {n1, n2, n3};
        StringBuilder parts = new StringBuilder();
        boolean isDeepCopy = true;
        RandomListNode cursor = copied;
        while (cursor != null) {
            if (parts.length() > 0) {
                parts.append(" -> ");
            }
            parts.append(cursor.label).append("(")
                    .append(cursor.random == null ? "null" : cursor.random.label).append(")");
            for (RandomListNode original : originals) {
                if (original == cursor || original == cursor.next || original == cursor.random) {
                    isDeepCopy = false;
                }
            }
            cursor = cursor.next;
        }
        System.out.println("复制结果：" + parts);
        System.out.println("是否深拷贝：" + isDeepCopy);
    }
}
