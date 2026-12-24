/**
 * 2020 年下半年 · 下午试题六（Java）
 * 考点：中介者（Mediator）
 * 卷面：整合 Amazon、Ebay 支付接口。2020 上半年停考。
 * 公开答案：
 * (1) void buy(double money, WebService service)
 * (2) WebServiceMediator
 * (3) abstract void buyService(double money)
 * (4) mediator.buy(money, this)
 * (5) mediator.buy(money, this)
 *
 * 应试：(1) 到实现类 ConcreteServiceMediator 里找接口还没声明的 buy。
 *       (3) 到 Amazon/Ebay 里找抽象类还没声明的 buyService。
 *       (4)(5) 同事不互相调用，只调 mediator.buy(money, this)。
 *
 * 编译运行：javac 2020-02.java && java -cp . Exam202002
 */
class Exam202002 {
    public static void main(String[] args) {
        Amazon amazon = new Amazon();
        Ebay ebay = new Ebay();
        ConcreteServiceMediator mediator = new ConcreteServiceMediator();
        mediator.setAmazon(amazon);
        mediator.setEbay(ebay);
        amazon.setMediator(mediator);
        ebay.setMediator(mediator);
        amazon.buyService(100);
        ebay.buyService(80);
    }
}

interface WebServiceMediator {
    // (1) 考空
    void buy(double money, WebService service);

    void setAmazon(WebService amazon);

    void setEbay(WebService ebay);
}

abstract class WebService {
    // (2) 考空
    protected WebServiceMediator mediator;

    public abstract void setMediator(WebServiceMediator mediator);

    // (3) 考空
    public abstract void buyService(double money);

    public abstract void search(double money);
}

class ConcreteServiceMediator implements WebServiceMediator {
    private WebService amazon;
    private WebService ebay;

    public ConcreteServiceMediator() {
        amazon = null;
        ebay = null;
    }

    public void setAmazon(WebService amazon) {
        this.amazon = amazon;
    }

    public void setEbay(WebService ebay) {
        this.ebay = ebay;
    }

    public void buy(double money, WebService service) {
        if (service == amazon) {
            amazon.search(money);
        } else {
            ebay.search(money);
        }
    }
}

class Amazon extends WebService {
    public void setMediator(WebServiceMediator mediator) {
        this.mediator = mediator;
    }

    public void buyService(double money) {
        // (4) 考空
        mediator.buy(money, this);
    }

    public void search(double money) {
        System.out.println("Amazon receive: " + money);
    }
}

class Ebay extends WebService {
    public void setMediator(WebServiceMediator mediator) {
        this.mediator = mediator;
    }

    public void buyService(double money) {
        // (5) 考空
        mediator.buy(money, this);
    }

    public void search(double money) {
        System.out.println("Ebay receive: " + money);
    }
}
