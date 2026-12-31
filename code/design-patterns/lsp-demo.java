/**
 * 里氏替换原则 Demo
 * - Java 实现：Square 继承 Rectangle 后改变了父类方法的行为约定
 */
class Rectangle {
    protected int width;
    protected int height;

    Rectangle(int width, int height) {
        this.width = width;
        this.height = height;
    }

    void setWidth(int width) {
        this.width = width;
    }

    void setHeight(int height) {
        this.height = height;
    }

    int getArea() {
        return width * height;
    }
}

class Square extends Rectangle {
    Square(int side) {
        super(side, side);
    }

    // 正方形要求宽高相等，重写后行为与父类约定不一致
    @Override
    void setWidth(int width) {
        this.width = width;
        this.height = width;
    }

    @Override
    void setHeight(int height) {
        this.width = height;
        this.height = height;
    }
}

class LspDemo {
    static void printArea(Rectangle rectangle) {
        rectangle.setWidth(4);
        rectangle.setHeight(5);
        System.out.println("Area: " + rectangle.getArea());
    }

    public static void main(String[] args) {
        printArea(new Rectangle(0, 0)); // Area: 20
        printArea(new Square(0)); // Area: 25，替换后结果不同，违反里氏替换原则
    }
}
