/**
 * 接口隔离原则 Demo
 * - Java 实现：eat 与 fly 拆分为独立接口，Dog 只需实现 Animal
 */
interface Animal {
    void eat();
}

interface Flyable {
    void fly();
}

class Bird implements Animal, Flyable {
    @Override
    public void eat() {
        System.out.println("Bird is eating...");
    }

    @Override
    public void fly() {
        System.out.println("Bird is flying...");
    }
}

class Dog implements Animal {
    @Override
    public void eat() {
        System.out.println("Dog is eating...");
    }
}

class IspDemo {
    public static void main(String[] args) {
        Bird bird = new Bird();
        bird.eat();
        bird.fly();

        Dog dog = new Dog();
        dog.eat();
    }
}
