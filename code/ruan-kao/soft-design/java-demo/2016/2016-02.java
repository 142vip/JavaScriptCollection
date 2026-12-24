/**
 * 2016 年下半年 · 下午试题五 / 六（Java）
 * 考点：装饰（Decorator）
 * 卷面：发票 Invoice 由抬头 Head、正文、脚注 Foot 构成，装饰器动态叠加打印。
 * 公开解析空位：
 * (1) ticket.printInvoice()
 * (2) super.printInvoice()
 * (3) super.printInvoice()
 * (4) new HeadDecorator(new FootDecorator(t))
 * (5) new HeadDecorator(new FootDecorator(null))
 *
 * 应试：装饰器持有下一层票据。抬头先打印自己再 super；脚注先 super 再打印自己。
 *       (4) 包住真实发票，(5) 里层传 null，正文不会打印。
 *
 * 编译运行：javac 2016-02.java && java -cp . Exam201602
 */
class Exam201602 {
    public static void main(String[] args) {
        Invoice t = new Invoice();
        Invoice ticket;
        // (4) 考空：抬头包脚注，脚注包正文
        ticket = new HeadDecorator(new FootDecorator(t));
        ticket.printInvoice();
        System.out.println("------------------");
        // (5) 考空：没有正文
        ticket = new HeadDecorator(new FootDecorator(null));
        ticket.printInvoice();
    }
}

class Invoice {
    public void printInvoice() {
        System.out.println("This is the content of the invoice!");
    }
}

class Decorator extends Invoice {
    protected Invoice ticket;

    public Decorator(Invoice t) {
        ticket = t;
    }

    public void printInvoice() {
        if (ticket != null) {
            // (1) 考空
            ticket.printInvoice();
        }
    }
}

class HeadDecorator extends Decorator {
    public HeadDecorator(Invoice t) {
        super(t);
    }

    public void printInvoice() {
        System.out.println("This is the header of the invoice!");
        // (2) 考空
        super.printInvoice();
    }
}

class FootDecorator extends Decorator {
    public FootDecorator(Invoice t) {
        super(t);
    }

    public void printInvoice() {
        // (3) 考空
        super.printInvoice();
        System.out.println("This is the footnote of the invoice!");
    }
}
