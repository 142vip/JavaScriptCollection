import java.util.ArrayList;
import java.util.List;

/**
 * 迪米特法则 Demo
 * - Java 实现：Team 只通过 Person 的 getName 获取成员姓名
 */
class Person {
    private final String name;

    Person(String name) {
        this.name = name;
    }

    String getName() {
        return name;
    }
}

class Team {
    private final List<Person> members = new ArrayList<>();

    void addMember(Person member) {
        members.add(member);
    }

    void printTeamMembers() {
        for (Person member : members) {
            System.out.println(member.getName());
        }
    }
}

class LodDemo {
    public static void main(String[] args) {
        Person john = new Person("John");
        Person jane = new Person("Jane");
        Team team = new Team();

        team.addMember(john);
        team.addMember(jane);

        team.printTeamMembers();
    }
}
