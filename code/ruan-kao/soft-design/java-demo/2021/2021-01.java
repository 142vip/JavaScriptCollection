/**
 * 2021 年上半年 · 下午试题六（Java）
 * 考点：组合（Composite）
 * 说明：公司与部门组成树，客户端对叶子和容器统一 add / display。
 *
 * 应试：Component 声明 add 与业务方法；Composite 用 List 存孩子并递归；
 *       Leaf 的 add 空实现或抛异常。透明组合里叶子也有 add。
 *
 * 编译运行：
 *   javac 2021-01.java && java -cp . Exam202101
 */
class Exam202101 {
    public static void main(String[] args) {
        Company root = new ConcreteCompany("北京总公司");
        Company hr = new HRDepartment("总公司人力资源部");
        Company east = new ConcreteCompany("华东分公司");
        Company eastHr = new HRDepartment("华东人力资源部");
        // (4) 考空：把孩子挂到容器
        root.add(hr);
        root.add(east);
        east.add(eastHr);
        root.display(1);
    }
}

abstract class Company {
    protected String name;

    public Company(String name) {
        this.name = name;
    }

    public abstract void add(Company company);

    public abstract void display(int depth);
}

class ConcreteCompany extends Company {
    private final java.util.List<Company> children = new java.util.ArrayList<Company>();

    public ConcreteCompany(String name) {
        super(name);
    }

    public void add(Company company) {
        // (1) 考空：容器保存子节点
        children.add(company);
    }

    public void display(int depth) {
        System.out.println(indent(depth) + name);
        for (Company child : children) {
            // (2) 考空：递归显示
            child.display(depth + 2);
        }
    }

    private static String indent(int depth) {
        StringBuilder builder = new StringBuilder();
        for (int i = 0; i < depth; i++) {
            builder.append('-');
        }
        return builder.toString();
    }
}

class HRDepartment extends Company {
    public HRDepartment(String name) {
        super(name);
    }

    public void add(Company company) {
        // (3) 考空：叶子不组合
    }

    public void display(int depth) {
        StringBuilder builder = new StringBuilder();
        for (int i = 0; i < depth; i++) {
            builder.append('-');
        }
        System.out.println(builder.append(name));
    }
}
