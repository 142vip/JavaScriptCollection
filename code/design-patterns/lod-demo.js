/**
 * 迪米特法则 Demo
 * - 又叫最少知道原则：Team 只通过 Person 的公共方法获取姓名
 */
class Person {
  #name

  constructor(name) {
    this.#name = name
  }

  getName() {
    return this.#name
  }
}

class Team {
  #members = []

  addMember(member) {
    this.#members.push(member)
  }

  printTeamMembers() {
    for (const member of this.#members) {
      console.log(member.getName())
    }
  }
}

// 使用示例
const john = new Person('John')
const jane = new Person('Jane')
const team = new Team()

team.addMember(john)
team.addMember(jane)

team.printTeamMembers()
