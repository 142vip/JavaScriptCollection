/**
 * 比较版本号
 * 思路：按点号切分版本号，逐段转成整数比较，缺失的段按 0 处理
 * 时间复杂度 O(n + m)，空间复杂度 O(n + m)
 */
public class CompareVersion {
    /**
     * 比较两个版本号，version1 大于返回 1，小于返回 -1，相等返回 0
     */
    public static int compareVersion(String version1, String version2) {
        String[] parts1 = version1.split("\\.");
        String[] parts2 = version2.split("\\.");
        int maxLen = Math.max(parts1.length, parts2.length);

        for (int i = 0; i < maxLen; i++) {
            int num1 = i < parts1.length ? Integer.parseInt(parts1[i]) : 0;
            int num2 = i < parts2.length ? Integer.parseInt(parts2[i]) : 0;
            if (num1 > num2) {
                return 1;
            }
            if (num1 < num2) {
                return -1;
            }
        }
        return 0;
    }

    public static void main(String[] args) {
        System.out.println("比较 1.02 与 1.2：" + compareVersion("1.02", "1.2"));
        System.out.println("比较 1.2 与 1.10：" + compareVersion("1.2", "1.10"));
        System.out.println("比较 2.1 与 1.9：" + compareVersion("2.1", "1.9"));
    }
}
