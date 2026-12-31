/**
 * 单一职责原则 Demo
 * - Java 实现
 */
class User {
    private final String id;
    private final String name;
    private final String email;

    User(String id, String name, String email) {
        this.id = id;
        this.name = name;
        this.email = email;
    }

    String getId() {
        return id;
    }

    String getName() {
        return name;
    }

    String getEmail() {
        return email;
    }
}

interface UserService {
    User getUserById(String userId);
}

interface EmailService {
    void sendEmail(User user, String message);
}

class DatabaseUserService implements UserService {
    @Override
    public User getUserById(String userId) {
        // 从数据库中获取用户信息
        return new User(userId, "John Doe", "john.doe@example.com");
    }
}

class EmailSender implements EmailService {
    @Override
    public void sendEmail(User user, String message) {
        // 发送电子邮件给用户
        System.out.println("Sending email to " + user.getEmail() + ": " + message);
    }
}

class UserProcessor {
    private final UserService userService;
    private final EmailService emailService;

    UserProcessor(UserService userService, EmailService emailService) {
        this.userService = userService;
        this.emailService = emailService;
    }

    void processUser(String userId) {
        User user = userService.getUserById(userId);
        // 执行用户处理逻辑
        String message = "Hello, " + user.getName();
        emailService.sendEmail(user, message);
    }
}

class SrpDemo {
    public static void main(String[] args) {
        UserService userService = new DatabaseUserService();
        EmailService emailService = new EmailSender();

        UserProcessor processor = new UserProcessor(userService, emailService);
        processor.processUser("123");
    }
}
