/**
 * 迪米特法则 Demo
 * - C 语言实现：Team 只通过 person_get_name 访问 Person 的姓名
 */
#include <stdio.h>

typedef struct {
    const char *name;
} Person;

const char *person_get_name(const Person *person) {
    return person->name;
}

typedef struct {
    Person members[8];
    int count;
} Team;

void team_add_member(Team *team, Person member) {
    if (team->count < 8) {
        team->members[team->count++] = member;
    }
}

void team_print_members(const Team *team) {
    for (int i = 0; i < team->count; i++) {
        printf("%s\n", person_get_name(&team->members[i]));
    }
}

int main(void) {
    Person john = {"John"};
    Person jane = {"Jane"};
    Team team = {0};

    team_add_member(&team, john);
    team_add_member(&team, jane);
    team_print_members(&team);

    return 0;
}
