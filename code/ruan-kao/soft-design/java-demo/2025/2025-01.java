/**
 * 2025 年上半年 · 下午 Java（考生回忆）
 * 考点：适配器（Adapter，对象适配器）
 * 回忆空位（两份回忆在修饰符上略有差别）：
 * (1) void play(String audioType, String fileName)
 * (2) void playVlc(String fileName)
 * (3) void playMp4(String fileName)
 * (4) AdvanceMediaPlayer    另一份作 private AdvanceMediaPlayer
 * (5) MediaPlayer           另一份作 private MediaPlayer
 * 类名按回忆使用 AdvanceMediaPlayer（少一个 d）。
 * VlcPlayer / Mp4Player / AudioPlayer 的方法体是按这 5 个空能确定的调用关系写成的，卷面若有省略以试卷为准。
 *
 * 应试：旧接口只有 playVlc / playMp4，新接口只要 play。适配器按 audioType 转发，AudioPlayer 只在 vlc/mp4 时 new 适配器。
 *
 * 编译运行：javac 2025-01.java && java -cp . Exam202501
 */
class Exam202501 {
    public static void main(String[] args) {
        AudioPlayer player = new AudioPlayer();
        player.play("mp3", "alone.mp3");
        player.play("vlc", "far.vlc");
        player.play("mp4", "mind.mp4");
        player.play("avi", "other.avi");
    }
}

interface MediaPlayer {
    // (1) 考空
    void play(String audioType, String fileName);
}

interface AdvanceMediaPlayer {
    // (2) 考空
    void playVlc(String fileName);

    // (3) 考空
    void playMp4(String fileName);
}

class VlcPlayer implements AdvanceMediaPlayer {
    public void playVlc(String fileName) {
        System.out.println("Playing vlc file. Name: " + fileName);
    }

    public void playMp4(String fileName) {
    }
}

class Mp4Player implements AdvanceMediaPlayer {
    public void playVlc(String fileName) {
    }

    public void playMp4(String fileName) {
        System.out.println("Playing mp4 file. Name: " + fileName);
    }
}

class MediaAdapter implements MediaPlayer {
    // (4) 考空
    private AdvanceMediaPlayer advancedMusicPlayer;

    public MediaAdapter(String audioType) {
        if (audioType.equalsIgnoreCase("vlc")) {
            advancedMusicPlayer = new VlcPlayer();
        } else if (audioType.equalsIgnoreCase("mp4")) {
            advancedMusicPlayer = new Mp4Player();
        }
    }

    public void play(String audioType, String fileName) {
        if (audioType.equalsIgnoreCase("vlc")) {
            advancedMusicPlayer.playVlc(fileName);
        } else if (audioType.equalsIgnoreCase("mp4")) {
            advancedMusicPlayer.playMp4(fileName);
        }
    }
}

class AudioPlayer implements MediaPlayer {
    // (5) 考空
    private MediaPlayer mediaAdapter;

    public void play(String audioType, String fileName) {
        if (audioType.equalsIgnoreCase("mp3")) {
            System.out.println("Playing mp3 file. Name: " + fileName);
        } else if (audioType.equalsIgnoreCase("vlc") || audioType.equalsIgnoreCase("mp4")) {
            mediaAdapter = new MediaAdapter(audioType);
            mediaAdapter.play(audioType, fileName);
        } else {
            System.out.println("Invalid media. " + audioType + " format not supported");
        }
    }
}


public class Main {
    public static void main(String[] args) {
        System.out.println("hello");
    }
}
