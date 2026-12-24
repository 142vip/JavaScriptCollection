/**
 * 2022 年下半年 · 下午试题六（Java）
 * 考点：外观（Facade）
 * 说明：就医时患者只找接待员。接待员依次完成挂号、门诊、取药。
 *       公开回忆类：Patient、Disposer、Registry、Doctor、Pharmacy、Facade、ConcretePatient。
 *       CSDN 回忆版 Java 空位对应：getName、dispose、new ConcretePatient、Facade、new Facade、f.dispose。
 *
 * 应试：子系统各自实现 Disposer；Facade.dispose 按顺序调用，客户端不直接 new Registry/Doctor/Pharmacy。
 *
 * 编译运行：
 *   javac 2022-02.java && java -cp . Exam202202
 */
class Exam202202 {
    public static void main(String[] args) {
        // (3) 考空：new ConcretePatient("Alice")
        Patient patient = new ConcretePatient("Alice");
        // (4)(5) 考空：Facade f = new Facade(patient)
        Facade f = new Facade(patient);
        // (6) 考空：f.dispose()
        f.dispose();
    }
}

interface Patient {
    // (1) 考空：String getName()
    String getName();
}

interface Disposer {
    // (2) 考空：void dispose(Patient patient)
    void dispose(Patient patient);
}

class Registry implements Disposer {
    public void dispose(Patient patient) {
        System.out.println("I am registering..." + patient.getName());
    }
}

class Doctor implements Disposer {
    public void dispose(Patient patient) {
        System.out.println("I am diagnosing..." + patient.getName());
    }
}

class Pharmacy implements Disposer {
    public void dispose(Patient patient) {
        System.out.println("I am giving medicine..." + patient.getName());
    }
}

class Facade {
    private Patient patient;

    public Facade(Patient patient) {
        this.patient = patient;
    }

    public void dispose() {
        Registry registry = new Registry();
        Doctor doctor = new Doctor();
        Pharmacy pharmacy = new Pharmacy();
        registry.dispose(patient);
        doctor.dispose(patient);
        pharmacy.dispose(patient);
    }
}

class ConcretePatient implements Patient {
    private final String name;

    public ConcretePatient(String name) {
        this.name = name;
    }

    public String getName() {
        return name;
    }
}
