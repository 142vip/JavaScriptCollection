/**
 * 2016 年上半年 · 下午试题六（Java）
 * 考点：适配器（Adapter，类适配器）
 * 卷面：已有 Address（street/zip/city），要接到 Dutch 接口（straat/postcode/plaats）。
 *
 * 考空：
 * (1) Address address
 * (2) address.street()
 * (3) address.zip()
 * (4) address.city()
 * (5) DutchAddress addrAdapter = new DutchAddressAdapter(addr)
 *
 * 应试：先看 extends 谁。子类方法名是荷兰语，方法体只转发到已有的英语方法，不要重写地址逻辑。
 *
 * 编译运行：javac 2016-01.java && java -cp . Exam201601
 */
class Exam201601 {
    public static void main(String[] args) {
        Address addr = new Address();
        // (5) 考空
        DutchAddress addrAdapter = new DutchAddressAdapter(addr);
        System.out.println("The DutchAddress");
        testDutch(addrAdapter);
    }

    static void testDutch(DutchAddress addr) {
        addr.straat();
        addr.postcode();
        addr.plaats();
    }
}

class Address {
    public void street() {
        System.out.println("street");
    }

    public void zip() {
        System.out.println("zip");
    }

    public void city() {
        System.out.println("city");
    }
}

class DutchAddress {
    public void straat() {
    }

    public void postcode() {
    }

    public void plaats() {
    }
}

class DutchAddressAdapter extends DutchAddress {
    // (1) 考空
    private Address address;

    public DutchAddressAdapter(Address addr) {
        address = addr;
    }

    public void straat() {
        // (2) 考空
        address.street();
    }

    public void postcode() {
        // (3) 考空
        address.zip();
    }

    public void plaats() {
        // (4) 考空
        address.city();
    }
}
