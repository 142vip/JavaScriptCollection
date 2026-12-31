/**
 * B 树
 * 思路：以 4 阶 B 树为例演示查找与插入，每个结点最多 3 个关键字、4 棵子树，
 * 关键字个数达到 4 个时从中间位置分裂，中间关键字上移到父结点
 * 时间复杂度 O(log n)，空间复杂度 O(n)
 */
public class BTree {
    private static final int ORDER = 4; // B 树的阶

    /**
     * B 树结点
     */
    private static class Node {
        int[] keys = new int[ORDER]; // 关键字，插入时临时存满 ORDER 个再分裂
        Node[] children = new Node[ORDER + 1]; // 子树指针，比关键字多一个
        int n; // 当前关键字个数
        boolean leaf; // 是否为叶子结点

        Node(boolean leaf) {
            this.leaf = leaf;
        }
    }

    /**
     * 分裂结果：上移的关键字和分裂出的右兄弟
     */
    private static class Split {
        int key;
        Node right;

        Split(int key, Node right) {
            this.key = key;
            this.right = right;
        }
    }

    /**
     * 查找结果：关键字所在结点和它在结点中的下标
     */
    private static class SearchResult {
        Node node;
        int pos;

        SearchResult(Node node, int pos) {
            this.node = node;
            this.pos = pos;
        }
    }

    private Node root = new Node(true);

    /**
     * 查找：返回关键字所在结点和下标，找不到返回 null
     */
    public SearchResult search(int key) {
        return search(root, key);
    }

    private SearchResult search(Node node, int key) {
        int i = 0;
        while (i < node.n && key > node.keys[i]) {
            i++;
        }
        if (i < node.n && node.keys[i] == key) {
            return new SearchResult(node, i);
        }
        if (node.leaf) {
            return null; // 到达叶子仍未命中
        }
        return search(node.children[i], key);
    }

    /**
     * 向以 node 为根的子树插入 key，若发生分裂返回分裂结果，否则返回 null
     */
    private Split insertInto(Node node, int key) {
        if (node.leaf) {
            // 叶子结点：找到插入位置，右侧关键字统一后移
            int i = node.n - 1;
            while (i >= 0 && key < node.keys[i]) {
                node.keys[i + 1] = node.keys[i];
                i--;
            }
            node.keys[i + 1] = key;
            node.n++;
        }
        else {
            // 内部结点：先下探到对应的子树
            int i = node.n - 1;
            while (i >= 0 && key < node.keys[i]) {
                i--;
            }
            Split childSplit = insertInto(node.children[i + 1], key);
            if (childSplit != null) {
                // 子结点分裂，把上移的关键字插入当前结点的有序位置
                int j = node.n - 1;
                while (j >= 0 && childSplit.key < node.keys[j]) {
                    node.keys[j + 1] = node.keys[j];
                    node.children[j + 2] = node.children[j + 1];
                    j--;
                }
                node.keys[j + 1] = childSplit.key;
                node.children[j + 2] = childSplit.right;
                node.n++;
            }
        }

        if (node.n < ORDER) {
            return null; // 关键字个数未超过上限，不用分裂
        }

        // 关键字达到 ORDER 个：从中间位置分裂，左半留原结点，右半放到新结点
        int mid = node.n / 2;
        Node right = new Node(node.leaf);
        int promoteKey = node.keys[mid];
        for (int i = mid + 1; i < node.n; i++) {
            right.keys[right.n++] = node.keys[i];
        }
        if (!node.leaf) {
            // 右半部分对应的子树一起挪到新结点
            for (int i = mid + 1; i <= node.n; i++) {
                right.children[i - mid - 1] = node.children[i];
            }
        }
        node.n = mid;
        return new Split(promoteKey, right);
    }

    /**
     * 插入入口：根结点分裂时新建根结点，B 树长高一层
     */
    public void insert(int key) {
        Split split = insertInto(root, key);
        if (split == null) {
            return;
        }
        Node newRoot = new Node(false);
        newRoot.keys[0] = split.key;
        newRoot.children[0] = root;
        newRoot.children[1] = split.right;
        newRoot.n = 1;
        root = newRoot;
    }

    /**
     * 按层缩进打印整棵树，便于核对结点分裂后的形态
     */
    public void print() {
        print(root, 0);
    }

    private void print(Node node, int depth) {
        for (int i = 0; i < depth; i++) {
            System.out.print("  ");
        }
        for (int i = 0; i < node.n; i++) {
            System.out.print((i == 0 ? "" : " ") + node.keys[i]);
        }
        System.out.println();
        if (!node.leaf) {
            for (int i = 0; i <= node.n; i++) {
                print(node.children[i], depth + 1);
            }
        }
    }

    public static void main(String[] args) {
        BTree tree = new BTree();
        int[] keys = {10, 20, 5, 6, 12, 30, 7, 17};
        for (int key : keys) {
            tree.insert(key);
        }

        System.out.println("4 阶 B 树结构：");
        tree.print();

        int[] queries = {17, 99};
        for (int key : queries) {
            SearchResult result = tree.search(key);
            if (result == null) {
                System.out.println("查找 " + key + "：失败");
            }
            else {
                System.out.println("查找 " + key + "：成功，位于结点关键字下标 " + result.pos);
            }
        }
    }
}
