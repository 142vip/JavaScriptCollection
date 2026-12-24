/**
 * 2021 年下半年 · 下午试题六（Java）
 * 考点：享元（Flyweight）
 * 说明：网络围棋。棋子颜色共享，坐标是外部状态。
 *       公开回忆类：Piece、BlackPiece、WhitePiece、PieceFactory、PieceBoard。
 *       希赛填空要点：抽象 draw；工厂返回 Piece；棋盘里 piece.draw()。
 *
 * 应试：内部状态（颜色）放享元，外部状态（坐标）由棋盘在 draw 时传入；
 *       工厂用 Map 缓存，相同颜色只 new 一次。
 *
 * 编译运行：
 *   javac 2021-02.java && java -cp . Exam202102
 */
class Exam202102 {
    public static void main(String[] args) {
        PieceBoard board = new PieceBoard();
        board.place(1, 2, "black");
        board.place(3, 4, "white");
        board.place(5, 6, "black");
        System.out.println("缓存棋子数 " + PieceFactory.getInstance().size());
    }
}

abstract class Piece {
    // (1) 考空：绘制接口，坐标是外部状态
    public abstract void draw(int x, int y);
}

class BlackPiece extends Piece {
    public void draw(int x, int y) {
        System.out.println("黑子 (" + x + "," + y + ")");
    }
}

class WhitePiece extends Piece {
    public void draw(int x, int y) {
        System.out.println("白子 (" + x + "," + y + ")");
    }
}

class PieceFactory {
    private static final PieceFactory INSTANCE = new PieceFactory();
    private final java.util.Map<String, Piece> pool = new java.util.HashMap<String, Piece>();

    public static PieceFactory getInstance() {
        return INSTANCE;
    }

    public int size() {
        return pool.size();
    }

    public Piece getPiece(String color) {
        Piece piece = pool.get(color);
        if (piece == null) {
            if ("black".equals(color)) {
                piece = new BlackPiece();
            } else {
                piece = new WhitePiece();
            }
            // (2) 考空：按颜色缓存
            pool.put(color, piece);
        }
        // (3) 考空：返回共享棋子
        return piece;
    }
}

class PieceBoard {
    public void place(int x, int y, String color) {
        // (4) 考空：从工厂取享元
        Piece piece = PieceFactory.getInstance().getPiece(color);
        // (5) 考空：外部状态在调用时传入
        piece.draw(x, y);
    }
}
