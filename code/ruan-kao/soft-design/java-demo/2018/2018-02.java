/**
 * 2018 年下半年 · 下午试题六（Java）
 * 考点：状态（State）
 * 卷面：航空会员 普卡 CBasic、银卡 CSilver、金卡 CGold，上下文 FrequentFlyer。
 * 公开解析的迁移：
 * (1) abstract double travel(int miles, FrequentFlyer context)
 * (2) 里程在 [25000, 50000) ：context.setState(context.silver)
 * (3) 里程 >= 50000 ：context.setState(context.gold)
 * (4) 金卡降到银卡：context.setState(context.silver)
 * (5) 金卡降到普卡：context.setState(context.basic)
 * 25000 / 50000 来自当年状态图说明。积分折算公式卷面省略，这里只打印等级，保证能运行。
 *
 * 应试：空在 travel 里，对照状态图填 setState，不要在 FrequentFlyer 里写 if-else。
 *
 * 编译运行：javac 2018-02.java && java -cp . Exam201802
 */
class Exam201802 {
    public static void main(String[] args) {
        FrequentFlyer flyer = new FrequentFlyer();
        flyer.travel(10000);
        flyer.travel(30000);
        flyer.travel(60000);
        flyer.travel(10000);
    }
}

class FrequentFlyer {
    CState state;
    CState basic = new CBasic();
    CState silver = new CSilver();
    CState gold = new CGold();

    public FrequentFlyer() {
        state = basic;
    }

    public void setState(CState state) {
        this.state = state;
    }

    public void travel(int miles) {
        state.travel(miles, this);
    }
}

abstract class CState {
    // (1) 考空
    public abstract double travel(int miles, FrequentFlyer context);
}

class CBasic extends CState {
    public double travel(int miles, FrequentFlyer context) {
        System.out.println("普卡，里程 " + miles);
        if (miles >= 25000 && miles < 50000) {
            // (2) 考空
            context.setState(context.silver);
            System.out.println("升级银卡");
        } else if (miles >= 50000) {
            // (3) 考空
            context.setState(context.gold);
            System.out.println("升级金卡");
        }
        return miles;
    }
}

class CSilver extends CState {
    public double travel(int miles, FrequentFlyer context) {
        System.out.println("银卡，里程 " + miles);
        if (miles < 25000) {
            context.setState(context.basic);
            System.out.println("降为普卡");
        } else if (miles >= 50000) {
            context.setState(context.gold);
            System.out.println("升级金卡");
        }
        return miles;
    }
}

class CGold extends CState {
    public double travel(int miles, FrequentFlyer context) {
        System.out.println("金卡，里程 " + miles);
        if (miles >= 25000 && miles < 50000) {
            // (4) 考空
            context.setState(context.silver);
            System.out.println("降为银卡");
        } else if (miles < 25000) {
            // (5) 考空
            context.setState(context.basic);
            System.out.println("降为普卡");
        }
        return miles;
    }
}
