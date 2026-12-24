/**
 * 2017 年上半年 · 下午试题六（Java）
 * 考点：建造者（Builder）
 * 说明：同一套装配步骤做出不同套餐（食物 + 饮料）。
 *
 * 应试：Director 不 new 具体产品，只按固定顺序调 Builder；
 *       空多在 setMealBuilder、construct 里的 buildFood/buildDrink、getMeal。
 *
 * 编译运行：
 *   javac 2017-01.java && java -cp . Exam201701
 */
class Exam201701 {
    public static void main(String[] args) {
        MealBuilder builder = new SubMealBuilderA();
        KFCWaiter waiter = new KFCWaiter();
        // (1) 考空：指挥者持有具体建造者
        waiter.setMealBuilder(builder);
        Meal meal = waiter.construct();
        meal.show();
    }
}

class Meal {
    private String food;
    private String drink;

    public void setFood(String food) {
        this.food = food;
    }

    public void setDrink(String drink) {
        this.drink = drink;
    }

    public void show() {
        System.out.println("套餐：" + food + " + " + drink);
    }
}

abstract class MealBuilder {
    protected Meal meal = new Meal();

    public abstract void buildFood();

    public abstract void buildDrink();

    public Meal getMeal() {
        return meal;
    }
}

class SubMealBuilderA extends MealBuilder {
    public void buildFood() {
        meal.setFood("汉堡");
    }

    public void buildDrink() {
        meal.setDrink("可乐");
    }
}

class KFCWaiter {
    private MealBuilder mb;

    public void setMealBuilder(MealBuilder mb) {
        // (2) 考空：注入建造者
        this.mb = mb;
    }

    public Meal construct() {
        // (3) 考空：固定步骤，先食物
        mb.buildFood();
        // (4) 考空：再饮料
        mb.buildDrink();
        // (5) 考空：取出产品
        return mb.getMeal();
    }
}
