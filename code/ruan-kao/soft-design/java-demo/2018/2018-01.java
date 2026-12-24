/**
 * 2018 年上半年 · 下午试题六（Java）
 * 考点：生成器 / 建造者（Builder）
 * 卷面类：Product、Builder、ConcreteBuilder1、Director。
 * 公开解析：
 * (1) void buildPartA()
 * (2) Product getResult()
 * (1)(2) 可对调，只要接口把 ConcreteBuilder1 里已有的两个方法补齐
 * (3) product.setPartA
 * (4) product.setPartB
 * (5) builder.buildPartA(); builder.buildPartB();
 *
 * 应试：接口缺什么，看实现类里多出来的方法。Director 只按顺序调用，不 new Product。
 *
 * 编译运行：javac 2018-01.java && java -cp . Exam201801
 */
class Exam201801 {
    public static void main(String[] args) {
        Director director1 = new Director(new ConcreteBuilder1());
        director1.construct();
    }
}

class Product {
    private String partA;
    private String partB;

    public void setPartA(String s) {
        partA = s;
        System.out.println(partA);
    }

    public void setPartB(String s) {
        partB = s;
        System.out.println(partB);
    }
}

interface Builder {
    // (1) 考空
    void buildPartA();

    void buildPartB();

    // (2) 考空
    Product getResult();
}

class ConcreteBuilder1 implements Builder {
    private Product product;

    public ConcreteBuilder1() {
        product = new Product();
    }

    public void buildPartA() {
        // (3) 考空
        product.setPartA("Component A");
    }

    public void buildPartB() {
        // (4) 考空
        product.setPartB("Component B");
    }

    public Product getResult() {
        return product;
    }
}

class Director {
    private Builder builder;

    public Director(Builder builder) {
        this.builder = builder;
    }

    public void construct() {
        // (5) 考空：固定顺序装配
        builder.buildPartA();
        builder.buildPartB();
    }
}
