/**
 * 2019 年上半年 · 下午试题六（Java）
 * 考点：策略（Strategy）
 * 说明：电影票原价不变，折扣算法可替换（学生 / 儿童 / VIP）。
 *
 * 应试：Context 组合 Strategy，不继承某种折扣；
 *       客户端 setDiscount，calculate 里只调 discount.calculate。
 *       与状态的差别：算法由外部指定，票自己不因内部状态偷偷换算法。
 *
 * 编译运行：
 *   javac 2019-01.java && java -cp . Exam201901
 */
class Exam201901 {
    public static void main(String[] args) {
        MovieTicket ticket = new MovieTicket();
        ticket.setPrice(60);
        // (4) 考空：运行时选定策略
        ticket.setDiscount(new StudentDiscount());
        System.out.println("学生票价 " + ticket.getPrice());
        ticket.setDiscount(new VipDiscount());
        System.out.println("VIP 票价 " + ticket.getPrice());
    }
}

interface Discount {
    double calculate(double price);
}

class StudentDiscount implements Discount {
    public double calculate(double price) {
        System.out.println("学生票");
        return price * 0.8;
    }
}

class ChildrenDiscount implements Discount {
    public double calculate(double price) {
        System.out.println("儿童票");
        return price - 10;
    }
}

class VipDiscount implements Discount {
    public double calculate(double price) {
        System.out.println("VIP 票");
        return price * 0.5;
    }
}

class MovieTicket {
    private double price;
    // (1) 考空：持有策略
    private Discount discount;

    public void setPrice(double price) {
        this.price = price;
    }

    public void setDiscount(Discount discount) {
        // (2) 考空
        this.discount = discount;
    }

    public double getPrice() {
        // (3) 考空：把计价交给策略
        return discount.calculate(price);
    }
}
