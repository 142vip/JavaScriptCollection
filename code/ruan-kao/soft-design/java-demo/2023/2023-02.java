/**
 * 2023 年下半年 · 下午试题六（Java）
 * 考点：观察者（Observer）
 * 公开卷回忆：实验室环境监测。环境数据变化后通知显示组件。
 * 类名：Observer、Subject、EnvironmentData、CurrentConditionsDisplay。
 * 回忆空位：
 * (1) Subject
 * (2) observer.update(temperature, humidity, cleanness)
 * (3) notifyObservers()
 * (4) measurementsChanged()
 * (5) this.envData.registerObserver(this)
 * 公开帖里的 main 不完整，下面用帖中出现的 65、30.4 补了一次测量，便于运行。
 *
 * 应试：主题维护观察者列表，setMeasurements 末尾触发通知；显示类构造时把自己注册进去。
 *
 * 编译运行：javac 2023-02.java && java -cp . Exam202302
 */
class Exam202302 {
    public static void main(String[] args) {
        EnvironmentData envData = new EnvironmentData();
        CurrentConditionsDisplay display = new CurrentConditionsDisplay(envData);
        envData.setMeasurements(26.5f, 65f, 30.4f);
        display.display();
    }
}

interface Observer {
    void update(float temp, float humidity, float cleanness);
}

interface Subject {
    void registerObserver(Observer o);

    void removeObserver(Observer o);

    void notifyObservers();
}

class EnvironmentData implements Subject { // (1) 考空：implements Subject
    private java.util.ArrayList<Observer> observers;
    private float temperature;
    private float humidity;
    private float cleanness;

    public EnvironmentData() {
        observers = new java.util.ArrayList<Observer>();
    }

    public void registerObserver(Observer o) {
        observers.add(o);
    }

    public void removeObserver(Observer o) {
        observers.remove(o);
    }

    public void notifyObservers() {
        for (int i = 0; i < observers.size(); i++) {
            Observer observer = observers.get(i);
            // (2) 考空
            observer.update(temperature, humidity, cleanness);
        }
    }

    public void measurementsChanged() {
        // (3) 考空
        notifyObservers();
    }

    public void setMeasurements(float temperature, float humidity, float cleanness) {
        this.temperature = temperature;
        this.humidity = humidity;
        this.cleanness = cleanness;
        // (4) 考空
        measurementsChanged();
    }
}

class CurrentConditionsDisplay implements Observer {
    private float temperature;
    private float humidity;
    private float cleanness;
    private Subject envData;

    public CurrentConditionsDisplay(Subject envData) {
        this.envData = envData;
        // (5) 考空
        this.envData.registerObserver(this);
    }

    public void update(float temperature, float humidity, float cleanness) {
        this.temperature = temperature;
        this.humidity = humidity;
        this.cleanness = cleanness;
        display();
    }

    public void display() {
        System.out.println("温度 " + temperature + " 湿度 " + humidity + " 洁净度 " + cleanness);
    }
}
