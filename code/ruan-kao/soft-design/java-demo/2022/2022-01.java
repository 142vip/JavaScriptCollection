/**
 * 2022 年上半年 · 下午试题六（Java）
 * 考点：备忘录（Memento）
 * 卷面类：Memento、Originator、CareTaker。
 * 公开答案：
 * (1) new Memento(state)
 * (2) memento.getState()
 * (3) void add(Memento state)
 * (4) Memento get(int index)
 * (5) originator.saveStateToMemento()
 * (6) originator.saveStateToMemento()
 *
 * 应试：Originator 负责创建备忘录和恢复；CareTaker 只存取，不碰 state 字段。
 *       (3)(4) 看 mementoList.add / get 的参数和返回值。
 *
 * 编译运行：javac 2022-01.java && java -cp . Exam202201
 */
class Exam202201 {
    public static void main(String[] args) {
        Originator originator = new Originator();
        CareTaker careTaker = new CareTaker();
        originator.setState("State #1");
        originator.setState("State #2");
        // (5) 考空
        careTaker.add(originator.saveStateToMemento());
        originator.setState("State #3");
        // (6) 考空
        careTaker.add(originator.saveStateToMemento());
        originator.setState("State #4");
        System.out.println("Current State: " + originator.getState());
        originator.getStateFromMemento(careTaker.get(0));
        System.out.println("First saved State: " + originator.getState());
        originator.getStateFromMemento(careTaker.get(1));
        System.out.println("Second saved State: " + originator.getState());
    }
}

class Memento {
    private String state;

    public Memento(String state) {
        this.state = state;
    }

    public String getState() {
        return state;
    }
}

class Originator {
    private String state;

    public void setState(String state) {
        this.state = state;
    }

    public String getState() {
        return state;
    }

    public Memento saveStateToMemento() {
        // (1) 考空
        return new Memento(state);
    }

    public void getStateFromMemento(Memento memento) {
        // (2) 考空
        state = memento.getState();
    }
}

class CareTaker {
    private java.util.List<Memento> mementoList = new java.util.ArrayList<Memento>();

    // (3) 考空
    public void add(Memento state) {
        mementoList.add(state);
    }

    // (4) 考空
    public Memento get(int index) {
        return mementoList.get(index);
    }
}
