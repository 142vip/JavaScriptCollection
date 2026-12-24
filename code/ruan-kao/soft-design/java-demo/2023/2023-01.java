/**
 * 2023 年上半年 · 下午 Java（试题五 / 六，与 C++ 二选一）
 * 考点：策略（Strategy）
 * 卷面：区间 Interval 用不同格式打印，COMMA / DOTS / LINE。
 * 公开答案：
 * (1) void doPrint(Interval val)
 * (2) ps.doPrint(this)
 * (3) st = new PrintIntervalsComma()
 * (4) st = new PrintIntervalsDots()
 * (5) st = new PrintIntervalsLine()
 *
 * 应试：接口方法看实现类里已经写好的 doPrint。switch 里 new 对应策略，Interval 自己不拼接字符串。
 *
 * 编译运行：javac 2023-01.java && java -cp . Exam202301
 */
class Exam202301 {
    public static PrintStrategy getStrategy(TYPE type) {
        PrintStrategy st = null;
        switch (type) {
            case COMMA:
                // (3) 考空
                st = new PrintIntervalsComma();
                break;
            case DOTS:
                // (4) 考空
                st = new PrintIntervalsDots();
                break;
            case LINE:
                // (5) 考空
                st = new PrintIntervalsLine();
                break;
            default:
                break;
        }
        return st;
    }

    public static void main(String[] args) {
        Interval interval = new Interval(1.7, 2.1);
        interval.printInterval(getStrategy(TYPE.COMMA));
        interval.printInterval(getStrategy(TYPE.DOTS));
        interval.printInterval(getStrategy(TYPE.LINE));
    }
}

enum TYPE {
    COMMA, DOTS, LINE
}

interface PrintStrategy {
    // (1) 考空
    void doPrint(Interval val);
}

class Interval {
    private double lowerBound;
    private double upperBound;

    public Interval(double lower, double upper) {
        lowerBound = lower;
        upperBound = upper;
    }

    public double getLower() {
        return lowerBound;
    }

    public double getUpper() {
        return upperBound;
    }

    public void printInterval(PrintStrategy ps) {
        // (2) 考空
        ps.doPrint(this);
    }
}

class PrintIntervalsComma implements PrintStrategy {
    public void doPrint(Interval val) {
        System.out.println("[" + val.getLower() + "," + val.getUpper() + "]");
    }
}

class PrintIntervalsDots implements PrintStrategy {
    public void doPrint(Interval val) {
        System.out.println("[" + val.getLower() + "..." + val.getUpper() + "]");
    }
}

class PrintIntervalsLine implements PrintStrategy {
    public void doPrint(Interval val) {
        System.out.println("[" + val.getLower() + "-" + val.getUpper() + "]");
    }
}
