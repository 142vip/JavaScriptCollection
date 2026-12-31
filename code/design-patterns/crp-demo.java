/**
 * 合成复用原则 Demo
 * - Java 实现：User 组合 Logger 接口，而不是继承某个日志类
 */
interface Logger {
    void log(String message);
}

class ConsoleLogger implements Logger {
    @Override
    public void log(String message) {
        System.out.println("[ConsoleLogger] " + message);
    }
}

class FileLogger implements Logger {
    @Override
    public void log(String message) {
        System.out.println("[FileLogger] " + message);
        // 将日志写入文件的具体实现
    }
}

class User {
    private final Logger logger;

    User(Logger logger) {
        this.logger = logger;
    }

    void save() {
        // 执行保存用户的逻辑
        logger.log("User saved.");
    }
}

class CrpDemo {
    public static void main(String[] args) {
        User userWithConsoleLogger = new User(new ConsoleLogger());
        userWithConsoleLogger.save();

        User userWithFileLogger = new User(new FileLogger());
        userWithFileLogger.save();
    }
}
