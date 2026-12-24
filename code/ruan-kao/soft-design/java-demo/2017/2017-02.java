/**
 * 2017 年下半年 · 下午试题六（Java）
 * 考点：桥接（Bridge）
 * 说明：图像格式（BMP/JPG）与操作系统实现（Windows/Linux）两个维度独立变化。
 *
 * 应试：抽象边持有 ImageImp，不继承 WinImp；
 *       parseFile 里解析矩阵后调用 imp.doPaint，不要在 Image 里写平台分支。
 *
 * 编译运行：
 *   javac 2017-02.java && java -cp . Exam201702
 */
class Exam201702 {
    public static void main(String[] args) {
        Image image = new BMPImage();
        // (4) 考空：运行时注入实现
        ImageImp imp = new WinImp();
        image.setImageImp(imp);
        image.parseFile("demo.bmp");
    }
}

class Matrix {
    public String name = "pixel-matrix";
}

interface ImageImp {
    void doPaint(Matrix matrix);
}

class WinImp implements ImageImp {
    public void doPaint(Matrix matrix) {
        System.out.println("Windows 绘制 " + matrix.name);
    }
}

class LinuxImp implements ImageImp {
    public void doPaint(Matrix matrix) {
        System.out.println("Linux 绘制 " + matrix.name);
    }
}

abstract class Image {
    // (1) 考空：桥接到实现
    protected ImageImp imp;

    public void setImageImp(ImageImp imp) {
        // (2) 考空：保存实现对象
        this.imp = imp;
    }

    public abstract void parseFile(String fileName);
}

class BMPImage extends Image {
    public void parseFile(String fileName) {
        Matrix matrix = new Matrix();
        System.out.println("解析 BMP：" + fileName);
        // (3) 考空：把绘制交给实现方
        imp.doPaint(matrix);
    }
}
