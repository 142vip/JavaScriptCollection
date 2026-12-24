/**
 * 2019 年下半年 · 下午试题六（Java）
 * 考点：观察者（Observer）
 * 说明：Office 文档打开、修改时通知资源管理器（DocExplorer）。
 *       公开回忆类名：OfficeDoc、DocExplorer。
 *
 * 应试：主题维护观察者列表；状态变化后 notifyObservers；
 *       观察者 update 里读主题，不要让 Explorer 去轮询文档。
 *
 * 编译运行：
 *   javac 2019-02.java && java -cp . Exam201902
 */
class Exam201902 {
    public static void main(String[] args) {
        OfficeDoc doc = new OfficeDoc("设计说明.docx");
        DocExplorer explorer = new DocExplorer();
        // (4) 考空：注册观察者
        doc.attach(explorer);
        doc.open();
        doc.edit();
    }
}

interface Observer {
    void update(Subject subject);
}

abstract class Subject {
    private final java.util.List<Observer> observers = new java.util.ArrayList<Observer>();

    public void attach(Observer observer) {
        // (1) 考空：加入观察者
        observers.add(observer);
    }

    public void notifyObservers() {
        for (Observer observer : observers) {
            // (2) 考空：逐个通知
            observer.update(this);
        }
    }
}

class OfficeDoc extends Subject {
    private final String name;
    private String status = "closed";

    public OfficeDoc(String name) {
        this.name = name;
    }

    public String getName() {
        return name;
    }

    public String getStatus() {
        return status;
    }

    public void open() {
        status = "opened";
        System.out.println("打开 " + name);
        // (3) 考空：状态变化后通知
        notifyObservers();
    }

    public void edit() {
        status = "edited";
        System.out.println("修改 " + name);
        notifyObservers();
    }
}

class DocExplorer implements Observer {
    public void update(Subject subject) {
        OfficeDoc doc = (OfficeDoc) subject;
        System.out.println("资源管理器刷新：" + doc.getName() + " -> " + doc.getStatus());
    }
}
