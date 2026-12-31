/**
 * 开闭原则 Demo
 * - Java 实现：新增形状只需实现 Shape 接口，无需修改 AreaCalculator
 */
interface Shape {
    double calculateArea();
}

class Rectangle implements Shape {
    private final double width;
    private final double height;

    Rectangle(double width, double height) {
        this.width = width;
        this.height = height;
    }

    @Override
    public double calculateArea() {
        return width * height;
    }
}

class Circle implements Shape {
    private final double radius;

    Circle(double radius) {
        this.radius = radius;
    }

    @Override
    public double calculateArea() {
        return Math.PI * radius * radius;
    }
}

class AreaCalculator {
    double calculateTotalArea(Shape[] shapes) {
        double totalArea = 0;
        for (Shape shape : shapes) {
            totalArea += shape.calculateArea();
        }
        return totalArea;
    }
}

class OcpDemo {
    public static void main(String[] args) {
        Shape[] shapes = {new Rectangle(5, 10), new Circle(7)};

        AreaCalculator areaCalculator = new AreaCalculator();
        double totalArea = areaCalculator.calculateTotalArea(shapes);
        System.out.println("Total Area: " + totalArea);
    }
}
