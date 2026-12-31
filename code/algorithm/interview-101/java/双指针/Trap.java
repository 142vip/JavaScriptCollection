/**
 * 接雨水问题
 * 思路：左右双指针从两端向中间收缩，分别维护左右两侧的最大高度，较小一侧的柱子贡献为当前最大高度减去自身高度
 * 时间复杂度 O(n)，空间复杂度 O(1)
 */
public class Trap {
    /**
     * 计算能接到的雨水总量
     */
    public static int trap(int[] height) {
        int left = 0;
        int right = height.length - 1;
        int leftMax = 0;
        int rightMax = 0;
        int result = 0;
        while (left < right) {
            leftMax = Math.max(leftMax, height[left]);
            rightMax = Math.max(rightMax, height[right]);
            if (leftMax < rightMax) {
                result += leftMax - height[left];
                left += 1;
            }
            else {
                result += rightMax - height[right];
                right -= 1;
            }
        }
        return result;
    }

    public static void main(String[] args) {
        int[] height = {0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1};
        System.out.println("能接到的雨水总量：" + trap(height));
    }
}
